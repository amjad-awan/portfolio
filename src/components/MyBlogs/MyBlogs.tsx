"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaCircleUser } from "react-icons/fa6";
import { FaComments } from "react-icons/fa";

import AnimatedItem from "../common/AnimatedItem/AnimatedItem";
import SectionsHead from "../SectionsHead/SectionsHead";
import Loader from "../common/Loader/Loader";
import styles from "./style.module.scss";
import { getBlogs } from "@/services/blogs";
import { convertToPic } from "@/helpers/picture";
import DateFormatter from "@/helpers/dateFormatter";

interface BlogProps {
  _id: string;
  photoId: string;
  createdAt: string;
  title: string;
  comments?: unknown[];
}

interface MyBlogsProps {
  button?: boolean;
}

const MyBlogs = ({ button }: MyBlogsProps) => {
  const [blogs, setBlogs] = useState<BlogProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const res = await getBlogs();
        setBlogs(res?.data ?? []);
      } catch (error) {
        console.error(error);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };
    loadBlogs();
  }, []);

  return (
    <div
      id="blogs"
      className="mx-auto mb-[100px] max-w-[1200px] px-[20px] pt-[60px] md:mb-[200px] md:pt-[100px] lg:px-0"
    >
      {/* Header */}
      <div className="flex flex-col items-start gap-[40px] md:flex-row md:items-end">
        <div className="max-w-[800px]">
          <SectionsHead
            lablePosition="left"
            lableText="MY BLOG"
            hPosition="left"
            h="Unlocking the potential of your personal brand"
          />
        </div>

        {button && (
          <Link
            href="/blogs"
            className="Button inline-flex w-[200px] justify-center bg-[var(--color-primary)] px-[20px] py-[15px] text-[14px] font-[600] text-[var(--color-black)] transition-all duration-300 hover:bg-[var(--black3)] hover:text-[var(--color-white)] md:ml-auto"
          >
            More Blog +
          </Link>
        )}
      </div>

      {/* States */}
      {isLoading && (
        <div className="my-[80px]">
          <Loader />
        </div>
      )}

      {!isLoading && hasError && (
        <p className="my-[80px] text-center text-[var(--color-white)]">
          Couldn&apos;t load blogs right now. Please try again later.
        </p>
      )}

      {!isLoading && !hasError && blogs.length === 0 && (
        <p className="my-[80px] text-center text-[var(--color-white)]">
          No blog posts yet.
        </p>
      )}

      {/* Grid */}
      <div className="mt-[40px] grid grid-cols-1 gap-x-[20px] gap-y-[50px] md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <AnimatedItem
            key={blog._id}
            el="div"
            cls={`${styles["__blog-card"]} w-full`}
          >
            <Link href={`/blog/${blog._id}`} className="group block w-full">
              {/* Image */}
              <div className="h-[300px] w-full overflow-hidden bg-[var(--body-color)]">
                <img
                  src={convertToPic(blog.photoId)}
                  alt={blog.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Info box overlapping the image */}
              <div className="relative z-10 mx-auto -mt-[76px] w-[90%] bg-[var(--bg-color)] px-[30px] pb-[30px] pt-[45px]">
                <div className="absolute left-1/2 top-[-15px] w-max min-w-[200px] max-w-full -translate-x-1/2 whitespace-nowrap bg-[var(--color-primary)] px-[17px] py-[13px] text-center text-[16px] font-[500] text-[var(--color-white)]">
                  {DateFormatter(blog.createdAt)}
                </div>

                <ul className="mb-[10px] flex justify-between gap-[20px]">
                  <li className="flex items-center gap-[10px] font-primary text-[.9rem] text-[var(--color-white)]">
                    <FaCircleUser className="text-[var(--color-primary)]" />
                    By admin
                  </li>
                  <li className="flex items-center gap-[10px] font-primary text-[.9rem] text-[var(--color-white)]">
                    <FaComments className="text-[var(--color-primary)]" />
                    Comments ({blog.comments?.length ?? 0})
                  </li>
                </ul>

                <h6
                  className={`${styles["__blog-title"]} min-h-[56px] text-center font-primary text-[20px] font-[600] leading-[28px] text-[var(--color-white)] transition-all duration-500 group-hover:text-[var(--color-primary)]`}
                >
                  {blog.title}
                </h6>
              </div>
            </Link>
          </AnimatedItem>
        ))}
      </div>
    </div>
  );
};

export default MyBlogs;