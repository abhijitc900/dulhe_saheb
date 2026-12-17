"use client";

import React from 'react';

const Breadcrumb = () => {
  return (
    <section className="breadcrumbcontainer">
      <div className="container px-3">
        <div className="row">
          <div className="col-12">
            <ol className="breadcrumb">
              <li><a href="/">Home</a></li>
              <li><a href="/cart">Cart</a></li>
              <li className="active">Checkout</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Breadcrumb;