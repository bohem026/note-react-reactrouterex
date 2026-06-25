import './App.css';
import { Routes, Route, NavLink, useParams } from 'react-router';

function Home() {
  return (
    <div>
      <h2>Home</h2>
      <p>Home...</p>
    </div>
  );
}

let contents = [
  { id: 1, title: 'HTML', description: 'HTML is..' },
  { id: 2, title: 'JS', description: 'JS is..' },
  { id: 3, title: 'React', description: 'React is..' },
];
function Topic() {
  let { topic_id } = useParams();
  console.log(topic_id);
  const _desc = contents.find((c) => c.id === Number(topic_id));
  return <div>{_desc.description}</div>;
}
function Topics() {
  return (
    <div>
      <h2>Topics</h2>
      <nav>
        <ul>
          {contents.map((c) => (
            <li key={c.id}>
              <NavLink to={`/topics/${c.id}`}>{c.title}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <Routes>
        <Route path=":topic_id" element={<Topic />}></Route>
      </Routes>
    </div>
  );
}
function Contact() {
  return (
    <div>
      <h2>Contact</h2>
      <p>Contact...</p>
    </div>
  );
}

function App() {
  return (
    <>
      <h1>Hello React Router DOM</h1>
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/topics">Topics</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/topics/*" element={<Topics />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
      </Routes>
    </>
  );
}
export default App;
