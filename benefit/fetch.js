/**
 * https://www.cninfo.com.cn/new/commonUrl/pageOfSearch?url=disclosure/list/search&keywords=%E5%9B%9E%E8%B4%AD
 */

const axios = require('axios')

const API = 'https://www.cninfo.com.cn/new/hisAnnouncement/query'

exports.fetchBenefitData = async () => {
  try {
    const response = await axios.post(
      API,
      new URLSearchParams({
        pageNum: 1,
        pageSize: 30,
        column: 'szse',
        tabName: 'fulltext',
        plate: '',
        stock: '',
        searchkey: '回馈',
        secid: '',
        category: '',
        trade: '',
        seDate: '',
        sortName: 'time',
        sortType: 'desc',
        isHLtitle: 'true',
      }),
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Content-Type': 'application/x-www-form-urlencoded',
          // Referer: LINK,
        },
        timeout: 10000,
      },
    )

    return response.data.announcements || []
  } catch (error) {
    console.error(`访问失败: ${API}`)
    console.error(`  错误: ${error.message}\n`)
    return []
  }
}
