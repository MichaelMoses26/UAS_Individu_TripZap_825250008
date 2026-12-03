import React from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import BlogSection01 from '../components/BlogSection01.jsx';
import BlogSection02 from '../components/BlogSection02.jsx';
import OriginalPageRuntime from '../components/OriginalPageRuntime.jsx';

export default function BlogPage() {
  return (
    <>
      <OriginalPageRuntime pageKey="blog" />
      <Breadcrumb title="Our Blog" />
      <div className="template-home-wrapper">
        <div className="page-content-home-page">
        <div className="elementor elementor-1263" data-elementor-id="1263" data-elementor-type="wp-page">
      <BlogSection01 />
      <BlogSection02 />
        </div>
        </div>
      </div>
    </>
  );
}
