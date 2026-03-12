function Post({ title, date, body }) {
  return (
    <article>
      <h2>{title}</h2>
      <time dateTime={date}>{date}</time>
      <p>{body}</p>
    </article>
  )
}

export default Post
