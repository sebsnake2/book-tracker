import { useEffect } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import type { BookSort } from "../model/types";

const searchSchema = z.object({
  query: z.string().trim().max(100, "Search query is too long."),

  sort: z.enum(["relevance", "new", "old"]),
});

type SearchFormData = z.infer<typeof searchSchema>;

interface BookSearchFormProps {
  query: string;
  sort: BookSort;

  onSubmit: (data: SearchFormData) => void;
}

export function BookSearchForm({ query, sort, onSubmit }: BookSearchFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),

    defaultValues: {
      query,
      sort,
    },
  });

  useEffect(() => {
    reset({
      query,
      sort,
    });
  }, [query, sort, reset]);

  return (
    <form className="card card-body mb-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="row g-3 align-items-end">
        <div className="col-md-8">
          <label className="form-label" htmlFor="book-search">
            Search books
          </label>

          <input
            id="book-search"
            className={`form-control ${errors.query ? "is-invalid" : ""}`}
            placeholder="Harry Potter, Tolkien, React..."
            {...register("query")}
          />

          {errors.query && (
            <div className="invalid-feedback">{errors.query.message}</div>
          )}
        </div>

        <div className="col-md-2">
          <label className="form-label" htmlFor="book-sort">
            Sort
          </label>

          <select id="book-sort" className="form-select" {...register("sort")}>
            <option value="relevance">Relevance</option>

            <option value="new">Newest</option>

            <option value="old">Oldest</option>
          </select>
        </div>

        <div className="col-md-2">
          <button type="submit" className="btn btn-primary w-100">
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
