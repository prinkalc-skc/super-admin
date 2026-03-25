"use client";

export default function Sub(props) {
console.log(props);

  return (
    <div className="p-10">
      <h1>{props.params.slug[0]} Management</h1>
      <p>Welcome to the Sub Management Page</p>
    </div>
  );    
}