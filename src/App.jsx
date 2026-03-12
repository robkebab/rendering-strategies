import './App.css'
import Header from './components/Header'
import Post from './components/Post'
import Footer from './components/Footer'

const posts = [
  {
    title: "Why I Switched to Plain HTML",
    date: "2026-03-12",
    body: "Sometimes the best framework is no framework. A single HTML file, a stylesheet, and a few lines of JavaScript can get you surprisingly far."
  },
  {
    title: "Morning Coffee Routine",
    date: "2026-03-10",
    body: "Two scoops, coarse grind, French press, four minutes. That's it. No pour-over theatrics, no scales. Just coffee."
  },
  {
    title: "Hello World",
    date: "2026-03-08",
    body: "First post. Nothing fancy here — just a simple blog to collect some thoughts. More to come."
  }
]

function App() {
  return (
    <>
      <Header />
      <main>
        {posts.map((post) => (
          <Post key={post.date} title={post.title} date={post.date} body={post.body} />
        ))}
      </main>
      <Footer />
    </>
  )
}

export default App
