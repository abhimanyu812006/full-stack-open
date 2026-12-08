const Header = ({ name }) => <h2>{name}</h2>

const Part = ({ name, exercises }) => (
  <p>
    {name} {exercises}
  </p>
)

const Content = ({ parts }) => (
  <div>
    {parts.map((part) => (
      <Part key={part.id} {...part} />
    ))}
  </div>
)

const Total = ({ parts }) => (
  <strong>
    Number of exercises {parts.reduce((sum, part) => sum + part.exercises, 0)}
  </strong>
)

const Course = ({ course }) => (
  <section className="course">
    <Header name={course.name} />
    <Content parts={course.parts} />
    <Total parts={course.parts} />
  </section>
)

export default Course
