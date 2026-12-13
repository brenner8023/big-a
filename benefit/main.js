const { fetchBenefitData } = require('./fetch')

const RECENT_DAYS = 15
const DAY = 24 * 60 * 60 * 1000

function formatTime(timestamp) {
  const date = new Date(timestamp)
  const pad = (num) => String(num).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

async function main() {
  const announcements = await fetchBenefitData()
  const startTime = Date.now() - RECENT_DAYS * DAY

  // 最近 7 天的数据，数组存储（含代码、简称、标题、公告时间、链接）
  const result = announcements
    .filter((item) => item.announcementTime >= startTime)
    .sort((a, b) => b.announcementTime - a.announcementTime)
    .map((item) => ({
      code: item.secCode,
      name: item.secName,
      title: item.announcementTitle,
      time: formatTime(item.announcementTime),
      url: `https://static.cninfo.com.cn/${item.adjunctUrl}`,
    }))

  console.log(`最近 ${RECENT_DAYS} 天共 ${result.length} 条\n`)
  result.forEach((item, index) => {
    console.log(`${index + 1}. ${item.code} ${item.name} ${item.time}`)
    console.log(`   ${item.title}`)
    console.log(`   ${item.url}\n`)
  })

  return result
}

main().catch(console.error)
