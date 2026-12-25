export const scheduleYear = 2027

export const courses = {
  largeScale: {
    title: "Design Large Scale System: The Fundamentals",
    path: "/large-scale-course",
    rounds: [
      {
        number: 3,
        date: "23-24 มกราคม",
        time: "9.00-17.30",
        status: "เต็มแล้ว",
      },
      {
        number: 4,
        date: "6-7 มีนาคม",
        time: "9.00-17.30",
        status: "รอเปิดรับสมัคร",
      },
    ],
  },
  techLead: {
    title: "Tech Leadership: Culture Building 101",
    path: "/techlead-course",
    rounds: [
      {
        number: 8,
        date: "24-25 เมษายน",
        time: "9.00-17.00",
        status: "รอเปิดรับสมัคร",
      },
    ],
  },
  humanistic: {
    title: "Humanistic Architecture",
    path: "/course",
    rounds: [
      {
        number: 10,
        date: "29-30 พฤษภาคม",
        time: "9.00-18.00",
        status: "รอเปิดรับสมัคร",
      },
    ],
  },
}

export function formatRound({ number, date, time, status }) {
  return `รอบที่ ${number}: วันที่ ${date} ${scheduleYear} เวลา ${time}${
    status ? ` [${status}]` : ""
  }`
}
