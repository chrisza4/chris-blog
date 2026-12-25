import React from "react"
import { Link } from "gatsby"

import * as styles from "../components/course/course.module.css"
import { courses, scheduleYear } from "../components/course/schedule"
import Layout from "../components/layout/mainLayout"
import SEO from "../components/seo"

const title = `Upcoming Courses ${scheduleYear}`
const description = `กำหนดการคอร์สเรียนปี ${scheduleYear} พร้อมลิงก์ไปยังรายละเอียดและข้อมูลการสมัครของแต่ละคอร์ส`

export default function UpcomingCourses({ location }) {
  return (
    <Layout location={location} title={title}>
      <SEO title={title} description={description} />
      <article className={styles.coursePage}>
        <h1 id="schedule-title">{title}</h1>
        <p>{description}</p>
        <div
          className={styles.scheduleScroll}
          role="region"
          aria-labelledby="schedule-title"
          tabIndex={0}
        >
          <table className={styles.scheduleTable}>
            <thead>
              <tr>
                <th scope="col">คอร์ส</th>
                <th scope="col">รอบที่</th>
                <th scope="col">วันและเวลาเรียน</th>
                <th scope="col">สถานะการสมัคร</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(courses).map(course =>
                course.rounds.map(round => (
                  <tr key={`${course.path}-${round.number}`}>
                    <th scope="row">
                      <Link to={course.path}>{course.title}</Link>
                    </th>
                    <td>{round.number}</td>
                    <td>
                      {round.date} {scheduleYear}
                      <br />
                      {round.time}
                    </td>
                    <td>{round.status || "ไม่ระบุ"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </article>
    </Layout>
  )
}
