import Link from "next/link";

export default function Blog(){
  return (<div>
    <h1>Blog</h1>
    <ul>
      <li>
        <Link href="/Posts/First-post">First Post</Link>
      </li>
      <li>
        <Link href="/Posts/Second-post">Second Post</Link>
      </li>
    </ul>
  </div>)
}