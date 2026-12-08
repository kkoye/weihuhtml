/* 江苏代维管理看板 · 数据文件
 * 以后只改这一个文件：城市、单位、人员、合同、标段、份额、通报都在这里。
 * 当前为界面原型示例数据，单位与人员来源 JYC待办.xlsx，合同/份额/证书/通报为占位值。
 *
 * 数据表：
 *   meta / cities / projects / units / staff / contracts / sections / shares / notices / timeline / inspection / outage / check
 *   - contracts: 合同档案（合同号、签约单位、起止、金额、标段）
 *   - sections:  标段划分（覆盖地市与区县、承担单位、关联合同）
 *   - shares:    地市 × 单位份额金额（万元），百分比由页面按地市总额计算
 *   - staff:     人员（unit 单位、section 标段、contract 合同）
 *   - notices:   通报（期次、地市、单位、问题数、整改状态、整改率）
 *   - timeline:  年度时序（季度重点、节假日保障），来自 27年.xmind；执行数据待接入
 *   - inspection: 巡检计划、巡检项、重点站址放电、特殊站址与隐患；执行数据待接入
 *   - outage:    退服总量、原因链路、目标、应急与隐患关联；执行数据待接入
 *   - check:     检查记录、问题整改、关注清单；关注清单复用 inspection.focus
 */
window.DB = {
  "meta": {
    "version": "v0.2 合同/份额/通报",
    "dataDate": "2026-11-30",
    "unit": "人/家",
    "source": "JYC待办.xlsx（代维、分区域表）+ 示例占位数据",
    "note": "合同、标段、份额、通报为示例数据；单位与人员覆盖关系来自 JYC待办.xlsx"
  },
  "cities": [
    {
      "code": "320100",
      "name": "南京市",
      "region": "苏南",
      "manager": "邵光明",
      "districts": [
        "高淳区",
        "鼓楼区",
        "建邺区",
        "江宁区",
        "溧水区",
        "六合区",
        "浦口区",
        "栖霞区",
        "秦淮区",
        "玄武区",
        "雨花台区"
      ]
    },
    {
      "code": "320200",
      "name": "无锡市",
      "region": "苏南",
      "manager": "陆剑波",
      "districts": [
        "北塘区",
        "滨湖区",
        "崇安区",
        "惠山区",
        "江阴市",
        "南长区",
        "锡山区",
        "新吴区",
        "宜兴市"
      ]
    },
    {
      "code": "320300",
      "name": "徐州市",
      "region": "苏北",
      "manager": "程彪",
      "districts": [
        "丰县",
        "鼓楼区1",
        "贾汪区",
        "沛县",
        "邳州市",
        "泉山区",
        "睢宁县",
        "铜山区",
        "新沂市",
        "云龙区"
      ]
    },
    {
      "code": "320400",
      "name": "常州市",
      "region": "苏南",
      "manager": "王鲲",
      "districts": [
        "金坛区",
        "溧阳市",
        "天宁区",
        "武进区",
        "新北区",
        "钟楼区"
      ]
    },
    {
      "code": "320500",
      "name": "苏州市",
      "region": "苏南",
      "manager": "蒋建勇",
      "districts": [
        "常熟市",
        "姑苏区",
        "虎丘区",
        "昆山市",
        "太仓市",
        "吴江区",
        "吴中区",
        "相城区",
        "园区",
        "张家港市"
      ]
    },
    {
      "code": "320600",
      "name": "南通市",
      "region": "苏中",
      "manager": "火森",
      "districts": [
        "崇川区",
        "港闸区",
        "海安县",
        "海门市",
        "开发区",
        "启东市",
        "如东县",
        "如皋市",
        "通州区"
      ]
    },
    {
      "code": "320700",
      "name": "连云港市",
      "region": "苏北",
      "manager": "王梓安",
      "districts": [
        "东海县",
        "赣榆区",
        "连云区",
        "灌南县",
        "灌云县",
        "海州区"
      ]
    },
    {
      "code": "320800",
      "name": "淮安市",
      "region": "苏北",
      "manager": "王臻",
      "districts": [
        "洪泽县",
        "淮安区",
        "淮阴区",
        "金湖县",
        "涟水县",
        "清河区",
        "清浦区",
        "盱眙县"
      ]
    },
    {
      "code": "320900",
      "name": "盐城市",
      "region": "苏北",
      "manager": "刘国军",
      "districts": [
        "滨海县",
        "大丰区",
        "东台市",
        "阜宁县",
        "建湖县",
        "射阳县",
        "亭湖区",
        "响水县",
        "盐都区"
      ]
    },
    {
      "code": "321000",
      "name": "扬州市",
      "region": "苏中",
      "manager": "刘祥",
      "districts": [
        "宝应县",
        "高邮市",
        "广陵区",
        "邗江区",
        "江都区",
        "仪征市"
      ]
    },
    {
      "code": "321100",
      "name": "镇江市",
      "region": "苏南",
      "manager": "朱鹏程",
      "districts": [
        "丹徒区",
        "丹阳市",
        "京口区",
        "句容市",
        "润州区",
        "扬中市",
        "镇江新区"
      ]
    },
    {
      "code": "321200",
      "name": "泰州市",
      "region": "苏中",
      "manager": "徐进",
      "districts": [
        "高港区",
        "海陵区",
        "姜堰区",
        "靖江市",
        "泰兴市",
        "兴化市"
      ]
    },
    {
      "code": "321300",
      "name": "宿迁市",
      "region": "苏北",
      "manager": "陈伟",
      "districts": [
        "沭阳县",
        "泗洪县",
        "泗阳县",
        "宿城区",
        "宿豫区"
      ]
    }
  ],
  "projects": [
    {
      "key": "integrated",
      "name": "综合代维",
      "color": "#1F5FAF",
      "desc": "日常综合维护、基站与线路巡检"
    },
    {
      "key": "tower",
      "name": "铁塔代维",
      "color": "#1E9E6A",
      "desc": "铁塔及配套机房、动力配套维护"
    },
    {
      "key": "rectify",
      "name": "铁塔整治",
      "color": "#E08A1E",
      "desc": "存量铁塔隐患整治与专项施工"
    },
    {
      "key": "dismantle",
      "name": "拆塔",
      "color": "#7A5AC8",
      "desc": "退役铁塔拆除及现场安全管理"
    }
  ],
  "units": [
    {
      "id": "U001",
      "name": "中邮建技术有限公司",
      "shortName": "中邮建技术",
      "types": [
        "integrated",
        "tower"
      ],
      "cities": {
        "integrated": [
          "320100",
          "320200",
          "320500",
          "320900",
          "321300"
        ],
        "tower": [
          "320500",
          "321300"
        ]
      },
      "areas": {
        "320100": [
          "江宁区",
          "溧水区",
          "高淳区"
        ],
        "320500": [
          "吴中区",
          "吴江区",
          "园区",
          "太仓市",
          "昆山市"
        ],
        "320200": [
          "北塘区",
          "南长区",
          "崇安区",
          "新吴区",
          "锡山区"
        ],
        "321300": [
          "宿豫区",
          "沭阳县"
        ],
        "320900": [
          "亭湖区",
          "建湖县",
          "盐都区"
        ]
      },
      "owner": "展银洪",
      "phone": "177****4228",
      "email": "zhanyinhong.jszyj@chinaccs.cn",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★★"
    },
    {
      "id": "U002",
      "name": "润建股份有限公司",
      "shortName": "润建",
      "types": [
        "integrated",
        "tower",
        "rectify"
      ],
      "cities": {
        "integrated": [
          "320200",
          "320500",
          "321000"
        ],
        "tower": [
          "320200",
          "320400",
          "321000",
          "321100"
        ],
        "rectify": [
          "321000",
          "321200",
          "320800"
        ]
      },
      "areas": {
        "320500": [
          "园区",
          "姑苏区",
          "相城区",
          "虎丘区"
        ],
        "320200": [
          "北塘区",
          "南长区",
          "宜兴市",
          "崇安区",
          "新吴区",
          "滨湖区",
          "锡山区"
        ],
        "321000": [
          "广陵区",
          "江都区",
          "高邮市"
        ],
        "320400": [
          "天宁区",
          "武进区",
          "钟楼区"
        ],
        "321100": [
          "丹阳市",
          "句容市"
        ],
        "321200": [
          "高港区",
          "海陵区",
          "姜堰区",
          "靖江市",
          "泰兴市"
        ],
        "320800": [
          "洪泽县",
          "淮安区",
          "淮阴区",
          "金湖县",
          "涟水县"
        ]
      },
      "owner": "孔存款",
      "phone": "158****3572",
      "email": "15850593572@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★☆☆"
    },
    {
      "id": "U003",
      "name": "嘉环科技股份有限公司",
      "shortName": "嘉环科技",
      "types": [
        "integrated",
        "tower"
      ],
      "cities": {
        "integrated": [
          "320600",
          "320700"
        ],
        "tower": [
          "320300",
          "320500"
        ]
      },
      "areas": {
        "320700": [
          "东海县",
          "赣榆区",
          "连云区"
        ],
        "320600": [
          "启东市",
          "如皋市",
          "崇川区",
          "海安县",
          "港闸区"
        ],
        "320500": [
          "吴中区",
          "吴江区",
          "姑苏区",
          "虎丘区"
        ],
        "320300": [
          "丰县",
          "沛县",
          "贾汪区",
          "铜山区",
          "鼓楼区1"
        ]
      },
      "owner": "胡倩文",
      "phone": "199****6640",
      "email": "qianwen.hu@bestlink.com.cn",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★★"
    },
    {
      "id": "U004",
      "name": "和勤通信技术有限公司",
      "shortName": "和勤通信技术",
      "types": [
        "integrated",
        "tower",
        "rectify",
        "dismantle"
      ],
      "cities": {
        "integrated": [
          "320500",
          "321100"
        ],
        "tower": [
          "320100",
          "320200",
          "320400",
          "320500"
        ],
        "rectify": [
          "320500",
          "320200",
          "320600"
        ],
        "dismantle": [
          "320100",
          "320200",
          "320400",
          "320500",
          "320600",
          "321100"
        ]
      },
      "areas": {
        "320500": [
          "常熟市",
          "张家港市",
          "相城区"
        ],
        "320600": [
          "如东县",
          "如皋市",
          "崇川区",
          "海安县",
          "港闸区"
        ],
        "321100": [
          "丹阳市",
          "句容市"
        ],
        "320400": [
          "新北区",
          "溧阳市",
          "金坛区"
        ],
        "320100": [
          "栖霞区",
          "溧水区",
          "高淳区",
          "鼓楼区"
        ],
        "320200": [
          "惠山区",
          "江阴市"
        ],
        "321000": [
          "宝应县",
          "高邮市",
          "广陵区",
          "邗江区",
          "江都区"
        ],
        "320300": [
          "丰县",
          "鼓楼区1",
          "贾汪区",
          "沛县",
          "邳州市"
        ],
        "320700": [
          "东海县",
          "赣榆区",
          "连云区",
          "灌南县",
          "灌云县"
        ],
        "321300": [
          "沭阳县",
          "泗洪县",
          "泗阳县",
          "宿城区",
          "宿豫区"
        ],
        "320800": [
          "洪泽县",
          "淮安区",
          "淮阴区",
          "金湖县",
          "涟水县"
        ]
      },
      "owner": "黄亚君",
      "phone": "139****8687",
      "email": "13961508687@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★☆"
    },
    {
      "id": "U005",
      "name": "广东长实通信科技有限公司",
      "shortName": "广东长实通信科技",
      "types": [
        "integrated",
        "tower",
        "rectify"
      ],
      "cities": {
        "integrated": [
          "321200"
        ],
        "tower": [
          "320100",
          "320600",
          "320900",
          "321100",
          "321200"
        ],
        "rectify": [
          "320100",
          "321100",
          "320400"
        ]
      },
      "areas": {
        "321200": [
          "兴化市",
          "姜堰区",
          "泰兴市",
          "海陵区",
          "靖江市",
          "高港区"
        ],
        "320100": [
          "六合区",
          "建邺区",
          "浦口区",
          "雨花台区"
        ],
        "320600": [
          "如东县",
          "如皋市",
          "崇川区",
          "海安县",
          "港闸区"
        ],
        "320900": [
          "响水县",
          "射阳县",
          "建湖县",
          "滨海县",
          "阜宁县"
        ],
        "321100": [
          "丹徒区",
          "京口区",
          "扬中市",
          "润州区",
          "镇江新区"
        ],
        "320500": [
          "常熟市",
          "姑苏区",
          "虎丘区",
          "昆山市",
          "太仓市"
        ],
        "320400": [
          "金坛区",
          "溧阳市",
          "天宁区",
          "武进区",
          "新北区"
        ]
      },
      "owner": "卢仁朝",
      "phone": "137****4263",
      "email": "13773004263@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★☆"
    },
    {
      "id": "U006",
      "name": "超讯通信股份有限公司",
      "shortName": "超讯通信",
      "types": [
        "integrated",
        "tower"
      ],
      "cities": {
        "integrated": [
          "320600"
        ],
        "tower": [
          "320200",
          "320800",
          "321200"
        ]
      },
      "areas": {
        "320600": [
          "如东县",
          "开发区",
          "海门市",
          "通州区"
        ],
        "320800": [
          "洪泽县",
          "淮安区",
          "盱眙县",
          "金湖县"
        ],
        "321200": [
          "姜堰区",
          "海陵区",
          "高港区"
        ],
        "320200": [
          "宜兴市"
        ]
      },
      "owner": "姜云",
      "phone": "188****6966",
      "email": "18816256966@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★☆☆"
    },
    {
      "id": "U007",
      "name": "中通服网盈科技有限公司",
      "shortName": "中通服网盈科技",
      "types": [
        "integrated"
      ],
      "cities": {
        "integrated": [
          "320300",
          "320400",
          "320800",
          "321100",
          "321200"
        ]
      },
      "areas": {
        "320400": [
          "新北区",
          "溧阳市",
          "金坛区"
        ],
        "320800": [
          "涟水县",
          "淮阴区",
          "清河区",
          "清浦区"
        ],
        "321200": [
          "兴化市",
          "泰兴市",
          "靖江市"
        ],
        "320300": [
          "泉山区",
          "睢宁县",
          "铜山区"
        ],
        "321100": [
          "丹徒区",
          "京口区",
          "扬中市",
          "润州区",
          "镇江新区"
        ]
      },
      "owner": "明菲",
      "phone": "189****3939",
      "email": "18951663939@189.cn",
      "period": "2025.07-2026.06",
      "status": "在服",
      "rating": "★★★☆☆"
    },
    {
      "id": "U008",
      "name": "中国通信建设第四工程局有限公司",
      "shortName": "中国通信建设第四工程局",
      "types": [
        "integrated"
      ],
      "cities": {
        "integrated": [
          "320100",
          "320200",
          "320900"
        ]
      },
      "areas": {
        "320100": [
          "六合区",
          "浦口区"
        ],
        "320200": [
          "惠山区",
          "滨湖区"
        ],
        "320900": [
          "东台市",
          "大丰区",
          "射阳县"
        ]
      },
      "owner": "郭华伟",
      "phone": "139****5504",
      "email": "13961255504@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★☆☆"
    },
    {
      "id": "U009",
      "name": "赛尔通信服务技术股份有限公司",
      "shortName": "赛尔通信服务技术",
      "types": [
        "integrated"
      ],
      "cities": {
        "integrated": [
          "320100"
        ]
      },
      "areas": {
        "320100": [
          "建邺区",
          "栖霞区",
          "玄武区",
          "秦淮区",
          "雨花台区",
          "鼓楼区"
        ]
      },
      "owner": "刘瑞",
      "phone": "180****7146",
      "email": "18013997146@189.cn",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★☆☆"
    },
    {
      "id": "U010",
      "name": "海纳实业控股集团有限公司",
      "shortName": "海纳实业控股集团",
      "types": [
        "integrated"
      ],
      "cities": {
        "integrated": [
          "320200",
          "320400",
          "320700"
        ]
      },
      "areas": {
        "320400": [
          "天宁区",
          "武进区",
          "钟楼区"
        ],
        "320700": [
          "海州区",
          "灌云县",
          "灌南县"
        ],
        "320200": [
          "江阴市"
        ]
      },
      "owner": "王建明",
      "phone": "180****5540",
      "email": "18035455540@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★☆☆"
    },
    {
      "id": "U011",
      "name": "江苏十方通信股份有限公司",
      "shortName": "江苏十方通信",
      "types": [
        "integrated"
      ],
      "cities": {
        "integrated": [
          "320500",
          "320800",
          "321300"
        ]
      },
      "areas": {
        "320800": [
          "洪泽县",
          "淮安区",
          "盱眙县",
          "金湖县"
        ],
        "320500": [
          "太仓市",
          "昆山市"
        ],
        "321300": [
          "宿城区",
          "泗洪县",
          "泗阳县"
        ]
      },
      "owner": "解艳",
      "phone": "139****2008",
      "email": "yzxieyan@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★☆"
    },
    {
      "id": "U012",
      "name": "天津京信通信系统有限公司",
      "shortName": "天津京信通信系统",
      "types": [
        "integrated"
      ],
      "cities": {
        "integrated": [
          "320300"
        ]
      },
      "areas": {
        "320300": [
          "丰县",
          "沛县",
          "贾汪区",
          "鼓楼区1"
        ]
      },
      "owner": "蔡俊",
      "phone": "138****9922",
      "email": "caij@comba.com.cn",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★★"
    },
    {
      "id": "U013",
      "name": "河南省通信工程局有限责任公司",
      "shortName": "河南省通信工程局",
      "types": [
        "integrated"
      ],
      "cities": {
        "integrated": [
          "320900"
        ]
      },
      "areas": {
        "320900": [
          "响水县",
          "滨海县",
          "阜宁县"
        ]
      },
      "owner": "郭传伟",
      "phone": "138****6828",
      "email": "13839116828@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★★"
    },
    {
      "id": "U014",
      "name": "中时讯通信建设有限公司",
      "shortName": "中时讯通信建设",
      "types": [
        "integrated"
      ],
      "cities": {
        "integrated": [
          "321000"
        ]
      },
      "areas": {
        "321000": [
          "仪征市",
          "宝应县",
          "邗江区"
        ]
      },
      "owner": "郜帆",
      "phone": "137****9966",
      "email": "13776299966@139.com",
      "period": "2025.07-2026.06",
      "status": "在服",
      "rating": "★★★★★"
    },
    {
      "id": "U015",
      "name": "中通建技术有限公司",
      "shortName": "中通建技术",
      "types": [
        "integrated"
      ],
      "cities": {
        "integrated": [
          "320300"
        ]
      },
      "areas": {
        "320300": [
          "云龙区",
          "新沂市",
          "邳州市"
        ]
      },
      "owner": "邓健",
      "phone": "137****9417",
      "email": "dengjian@ztjtc.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★☆"
    },
    {
      "id": "U016",
      "name": "杭州纵横通信股份有限公司",
      "shortName": "杭州纵横通信",
      "types": [
        "tower"
      ],
      "cities": {
        "tower": [
          "320800"
        ]
      },
      "areas": {
        "320800": [
          "涟水县",
          "淮阴区",
          "清河区",
          "清浦区"
        ]
      },
      "owner": "章庭斌",
      "phone": "137****4076",
      "email": "13705184076@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★☆"
    },
    {
      "id": "U017",
      "name": "武汉力豪通信科技有限公司",
      "shortName": "武汉力豪通信科技",
      "types": [
        "tower"
      ],
      "cities": {
        "tower": [
          "320700"
        ]
      },
      "areas": {
        "320700": [
          "东海县",
          "赣榆区",
          "连云区"
        ]
      },
      "owner": "刘明",
      "phone": "183****3455",
      "email": "18361343455@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★☆☆"
    },
    {
      "id": "U018",
      "name": "中邮科通信技术股份有限公司",
      "shortName": "中邮科通信技术",
      "types": [
        "tower"
      ],
      "cities": {
        "tower": [
          "320600",
          "320700",
          "320900",
          "321000"
        ]
      },
      "areas": {
        "320700": [
          "海州区",
          "灌云县",
          "灌南县"
        ],
        "320600": [
          "启东市",
          "开发区",
          "海门市",
          "通州区"
        ],
        "320900": [
          "东台市",
          "亭湖区",
          "大丰区",
          "盐都区"
        ],
        "321000": [
          "仪征市",
          "宝应县",
          "邗江区"
        ]
      },
      "owner": "方晓明",
      "phone": "189****7169",
      "email": "fangxm.fj@chinaccs.cn",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★☆"
    },
    {
      "id": "U019",
      "name": "电联工程技术股份有限公司",
      "shortName": "电联工程技术",
      "types": [
        "tower"
      ],
      "cities": {
        "tower": [
          "320100",
          "320300",
          "321300"
        ]
      },
      "areas": {
        "320100": [
          "江宁区",
          "玄武区",
          "秦淮区"
        ],
        "321300": [
          "宿城区",
          "泗洪县",
          "泗阳县"
        ],
        "320300": [
          "云龙区",
          "新沂市",
          "泉山区",
          "睢宁县",
          "邳州市"
        ]
      },
      "owner": "卢浩",
      "phone": "150****8338",
      "email": "15057128338@139.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★"
    },
    {
      "id": "U020",
      "name": "河北奥源金属结构有限公司",
      "shortName": "河北奥源金属结构",
      "types": [
        "rectify"
      ],
      "cities": {
        "rectify": [
          "320300",
          "321300",
          "320700",
          "320900"
        ]
      },
      "areas": {
        "320300": [
          "丰县",
          "鼓楼区1",
          "贾汪区",
          "沛县",
          "邳州市"
        ],
        "320700": [
          "东海县",
          "赣榆区",
          "连云区",
          "灌南县",
          "灌云县"
        ],
        "321300": [
          "沭阳县",
          "泗洪县",
          "泗阳县",
          "宿城区",
          "宿豫区"
        ],
        "320800": [
          "洪泽县",
          "淮安区",
          "淮阴区",
          "金湖县",
          "涟水县"
        ],
        "320900": [
          "响水县",
          "射阳县",
          "建湖县",
          "滨海县",
          "阜宁县"
        ]
      },
      "owner": "张兵",
      "phone": "176****0002",
      "email": "1071149410@qq.com",
      "period": "2026.01-2026.12",
      "status": "在服",
      "rating": "★★★★☆"
    },
    {
      "id": "U021",
      "name": "浙江德宝通讯科技股份有限公司",
      "shortName": "浙江德宝通讯科技",
      "types": [
        "dismantle"
      ],
      "cities": {
        "dismantle": [
          "320300",
          "320700",
          "320800",
          "320900",
          "321000",
          "321200",
          "321300"
        ]
      },
      "areas": {
        "320100": [
          "高淳区",
          "鼓楼区",
          "建邺区",
          "江宁区",
          "溧水区"
        ],
        "321100": [
          "丹徒区",
          "丹阳市",
          "京口区",
          "句容市",
          "润州区"
        ],
        "320400": [
          "金坛区",
          "溧阳市",
          "天宁区",
          "武进区",
          "新北区"
        ],
        "320200": [
          "北塘区",
          "滨湖区",
          "崇安区",
          "惠山区",
          "江阴市"
        ],
        "320500": [
          "常熟市",
          "姑苏区",
          "虎丘区",
          "昆山市",
          "太仓市"
        ],
        "320600": [
          "崇川区",
          "港闸区",
          "海安县",
          "海门市",
          "开发区"
        ]
      },
      "owner": "王正祥",
      "phone": "150****1798",
      "email": "wzx@dbchn.com",
      "period": "2025.07-2026.06",
      "status": "待审",
      "rating": "★★★☆☆"
    }
  ],
  "staff": [
    {
      "id": "S0001",
      "name": "白梅",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-07-12",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0002",
      "name": "张红梅",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320100",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-03-09",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0003",
      "name": "任成",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-27",
      "onJob": false,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0004",
      "name": "王亮",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-10-18",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0005",
      "name": "万娟",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320100",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-11-07",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0006",
      "name": "沈娟",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-10-10",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0007",
      "name": "汤敏",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320100",
      "post": "基站维护员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0008",
      "name": "雷琳",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-01-12",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0009",
      "name": "宋斌",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-01-15",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0010",
      "name": "陈帅",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320200",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-08-04",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0011",
      "name": "郝洋",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-12-30",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0012",
      "name": "陶峰",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320200",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2028-11-14",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0013",
      "name": "韩鑫",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320200",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-11-20",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0014",
      "name": "梁龙",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-12-08",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0015",
      "name": "蔡平",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320200",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-03-16",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0016",
      "name": "秦鑫",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320200",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2026-03-24",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0017",
      "name": "郝波",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-01-26",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0018",
      "name": "侯武",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320500",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-06-04",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0019",
      "name": "顾明",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320500",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-01-09",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0020",
      "name": "方宁",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320500",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-04-22",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0021",
      "name": "姜凤",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-12-10",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0022",
      "name": "郑峰",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320500",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-12-26",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0023",
      "name": "尹志强",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320500",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-08-20",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0024",
      "name": "邓刚",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320500",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2026-04-05",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0025",
      "name": "严武",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2028-08-08",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0026",
      "name": "田帅",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-11-15",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0027",
      "name": "魏勇",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320900",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-01-12",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0028",
      "name": "顾宇",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320900",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-04-26",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0029",
      "name": "孟雪",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320900",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-05-10",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0030",
      "name": "杨伟",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320900",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2027-06-06",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0031",
      "name": "武勇",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320900",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2026-02-01",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0032",
      "name": "姚龙",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320900",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-07-21",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0033",
      "name": "顾海涛",
      "unit": "U001",
      "ptype": "integrated",
      "city": "320900",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2028-03-26",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0034",
      "name": "卢飞",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-06-26",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0035",
      "name": "龚成",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-07-26",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0036",
      "name": "许超",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-05-12",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0037",
      "name": "万凯",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-09-04",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0038",
      "name": "徐洋",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-03-23",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0039",
      "name": "金凯",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-05-30",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0040",
      "name": "吕超",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2026-02-25",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0041",
      "name": "黎秀英",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-09-22",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0042",
      "name": "魏志强",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2028-12-26",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0043",
      "name": "吕刚",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-03-03",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0044",
      "name": "曹飞",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-06-27",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0045",
      "name": "罗杰",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-12-16",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0046",
      "name": "孙艳",
      "unit": "U001",
      "ptype": "integrated",
      "city": "321300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-04-19",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0047",
      "name": "叶武",
      "unit": "U001",
      "ptype": "tower",
      "city": "320500",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-05-05",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0048",
      "name": "郝康",
      "unit": "U001",
      "ptype": "tower",
      "city": "320500",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2026-09-17",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0049",
      "name": "姜勇",
      "unit": "U001",
      "ptype": "tower",
      "city": "320500",
      "post": "铁塔维护员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0050",
      "name": "何桂英",
      "unit": "U001",
      "ptype": "tower",
      "city": "320500",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-09-01",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0051",
      "name": "冯峰",
      "unit": "U001",
      "ptype": "tower",
      "city": "320500",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-04-09",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0052",
      "name": "魏静",
      "unit": "U001",
      "ptype": "tower",
      "city": "320500",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-06-27",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0053",
      "name": "万鹏",
      "unit": "U001",
      "ptype": "tower",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-12-06",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0054",
      "name": "廖雪",
      "unit": "U001",
      "ptype": "tower",
      "city": "320500",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-06-20",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0055",
      "name": "汤勇",
      "unit": "U001",
      "ptype": "tower",
      "city": "321300",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-02-26",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0056",
      "name": "潘飞",
      "unit": "U001",
      "ptype": "tower",
      "city": "321300",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-10-22",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0057",
      "name": "胡松",
      "unit": "U001",
      "ptype": "tower",
      "city": "321300",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-07-19",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0058",
      "name": "范玉兰",
      "unit": "U001",
      "ptype": "tower",
      "city": "321300",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-06-17",
      "onJob": true,
      "section": "B001",
      "contract": "C001"
    },
    {
      "id": "S0059",
      "name": "马军",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-06-22",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0060",
      "name": "蒋华",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-09-15",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0061",
      "name": "雷凤",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2028-11-26",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0062",
      "name": "熊楠",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-05-13",
      "onJob": false,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0063",
      "name": "卢峰",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-08-24",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0064",
      "name": "贾倩",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2027-01-04",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0065",
      "name": "邵平",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2026-12-20",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0066",
      "name": "苏晨",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-06-21",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0067",
      "name": "石龙",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-09-14",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0068",
      "name": "贺红梅",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-06-25",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0069",
      "name": "魏成",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2026-12-08",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0070",
      "name": "白慧",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-02-23",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0071",
      "name": "雷杰",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-10-02",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0072",
      "name": "曹伟",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320500",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2026-12-03",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0073",
      "name": "苏楠",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320500",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2026-12-05",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0074",
      "name": "闫勇",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320500",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2027-12-13",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0075",
      "name": "万明",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320500",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-06-29",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0076",
      "name": "钱康",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320500",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-02-06",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0077",
      "name": "万静",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320500",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-10-24",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0078",
      "name": "高宁",
      "unit": "U002",
      "ptype": "integrated",
      "city": "320500",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-04-01",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0079",
      "name": "钟文",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-04-04",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0080",
      "name": "肖平",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-10-17",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0081",
      "name": "蔡建国",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-12-01",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0082",
      "name": "程艳",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2027-08-01",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0083",
      "name": "陆倩",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-09-28",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0084",
      "name": "袁磊",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2027-09-09",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0085",
      "name": "苏娟",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2027-09-28",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0086",
      "name": "汤凤",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-10-11",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0087",
      "name": "孟岩",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-01-14",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0088",
      "name": "龚凯",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-05-04",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0089",
      "name": "梁娟",
      "unit": "U002",
      "ptype": "integrated",
      "city": "321000",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-02-19",
      "onJob": false,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0090",
      "name": "宋健",
      "unit": "U002",
      "ptype": "tower",
      "city": "320200",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-01-01",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0091",
      "name": "吕凯",
      "unit": "U002",
      "ptype": "tower",
      "city": "320200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-12-01",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0092",
      "name": "杨刚",
      "unit": "U002",
      "ptype": "tower",
      "city": "320200",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-05-28",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0093",
      "name": "于玉兰",
      "unit": "U002",
      "ptype": "tower",
      "city": "320200",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-11-07",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0094",
      "name": "吴健",
      "unit": "U002",
      "ptype": "tower",
      "city": "320200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2026-09-19",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0095",
      "name": "郝飞",
      "unit": "U002",
      "ptype": "tower",
      "city": "320200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-05-04",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0096",
      "name": "丁军",
      "unit": "U002",
      "ptype": "tower",
      "city": "320200",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-05-01",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0097",
      "name": "孙斌",
      "unit": "U002",
      "ptype": "tower",
      "city": "320200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-12-03",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0098",
      "name": "朱波",
      "unit": "U002",
      "ptype": "tower",
      "city": "320400",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2026-12-12",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0099",
      "name": "刘伟",
      "unit": "U002",
      "ptype": "tower",
      "city": "320400",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-01-24",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0100",
      "name": "叶鹏",
      "unit": "U002",
      "ptype": "tower",
      "city": "320400",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-02-25",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0101",
      "name": "龚志强",
      "unit": "U002",
      "ptype": "tower",
      "city": "320400",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-02-27",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0102",
      "name": "于林",
      "unit": "U002",
      "ptype": "tower",
      "city": "320400",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-11",
      "onJob": false,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0103",
      "name": "孔健",
      "unit": "U002",
      "ptype": "tower",
      "city": "320400",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-04-08",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0104",
      "name": "魏凯",
      "unit": "U002",
      "ptype": "tower",
      "city": "320400",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-02-12",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0105",
      "name": "苏军",
      "unit": "U002",
      "ptype": "tower",
      "city": "321000",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-19",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0106",
      "name": "邹岩",
      "unit": "U002",
      "ptype": "tower",
      "city": "321000",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-11-01",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0107",
      "name": "龚松",
      "unit": "U002",
      "ptype": "tower",
      "city": "321000",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-04-29",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0108",
      "name": "叶飞",
      "unit": "U002",
      "ptype": "tower",
      "city": "321000",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-10-03",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0109",
      "name": "沈杰",
      "unit": "U002",
      "ptype": "tower",
      "city": "321000",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-06-10",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0110",
      "name": "魏康",
      "unit": "U002",
      "ptype": "tower",
      "city": "321000",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-10-25",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0111",
      "name": "张超",
      "unit": "U002",
      "ptype": "tower",
      "city": "321000",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-10-26",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0112",
      "name": "金慧",
      "unit": "U002",
      "ptype": "tower",
      "city": "321100",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-03-12",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0113",
      "name": "付桂英",
      "unit": "U002",
      "ptype": "tower",
      "city": "321100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-09-08",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0114",
      "name": "汤华",
      "unit": "U002",
      "ptype": "tower",
      "city": "321100",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-11-12",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0115",
      "name": "尹康",
      "unit": "U002",
      "ptype": "tower",
      "city": "321100",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-05-08",
      "onJob": false,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0116",
      "name": "万健",
      "unit": "U002",
      "ptype": "tower",
      "city": "321100",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2026-07-22",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0117",
      "name": "万佳",
      "unit": "U002",
      "ptype": "tower",
      "city": "321100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-07-11",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0118",
      "name": "田杰",
      "unit": "U002",
      "ptype": "tower",
      "city": "321100",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-04-15",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0119",
      "name": "罗林",
      "unit": "U002",
      "ptype": "rectify",
      "city": "321000",
      "post": "焊工",
      "cert": "焊工证",
      "certExp": "2028-07-27",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0120",
      "name": "马鑫",
      "unit": "U002",
      "ptype": "rectify",
      "city": "321000",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-02-10",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0121",
      "name": "吴敏",
      "unit": "U002",
      "ptype": "rectify",
      "city": "321000",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-11-05",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0122",
      "name": "杨武",
      "unit": "U002",
      "ptype": "rectify",
      "city": "321200",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2027-09-05",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0123",
      "name": "杜敏",
      "unit": "U002",
      "ptype": "rectify",
      "city": "321200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-09-29",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0124",
      "name": "苏红梅",
      "unit": "U002",
      "ptype": "rectify",
      "city": "320800",
      "post": "焊工",
      "cert": "焊工证",
      "certExp": "2027-02-23",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0125",
      "name": "苏海涛",
      "unit": "U002",
      "ptype": "rectify",
      "city": "320800",
      "post": "整治施工员",
      "cert": "登高证",
      "certExp": "2027-11-14",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0126",
      "name": "胡成",
      "unit": "U002",
      "ptype": "rectify",
      "city": "320800",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2028-06-09",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0127",
      "name": "高敏",
      "unit": "U002",
      "ptype": "rectify",
      "city": "321200",
      "post": "整治施工员",
      "cert": "登高证",
      "certExp": "2028-03-04",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0128",
      "name": "朱霞",
      "unit": "U002",
      "ptype": "rectify",
      "city": "321200",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2027-02-06",
      "onJob": true,
      "section": "B002",
      "contract": "C002"
    },
    {
      "id": "S0129",
      "name": "卢海涛",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2028-08-22",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0130",
      "name": "王玉兰",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-10-31",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0131",
      "name": "段波",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-01-14",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0132",
      "name": "彭波",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-07-21",
      "onJob": false,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0133",
      "name": "金倩",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2026-12-22",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0134",
      "name": "沈雪",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-05-17",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0135",
      "name": "任杰",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2027-08-07",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0136",
      "name": "许佳",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-09-08",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0137",
      "name": "龚楠",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2026-04-24",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0138",
      "name": "方霞",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-09-08",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0139",
      "name": "曹龙",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-01-07",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0140",
      "name": "谢勇",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-11-26",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0141",
      "name": "雷飞",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320600",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2026-07-03",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0142",
      "name": "方艳",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-08-02",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0143",
      "name": "张雪",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-10-10",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0144",
      "name": "陆勇",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2026-12-22",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0145",
      "name": "田军",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2026-10-24",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0146",
      "name": "曾琳",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-06-19",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0147",
      "name": "范康",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-05-18",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0148",
      "name": "冯梅",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2026-12-24",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0149",
      "name": "汪海涛",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-07-25",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0150",
      "name": "贾雪",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-06-29",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0151",
      "name": "江浩",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-12-30",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0152",
      "name": "肖涛",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-07-15",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0153",
      "name": "闫文",
      "unit": "U003",
      "ptype": "integrated",
      "city": "320700",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2027-09-03",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0154",
      "name": "曹平",
      "unit": "U003",
      "ptype": "tower",
      "city": "320300",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-09-12",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0155",
      "name": "史雪",
      "unit": "U003",
      "ptype": "tower",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-12-19",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0156",
      "name": "沈军",
      "unit": "U003",
      "ptype": "tower",
      "city": "320300",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-05-25",
      "onJob": false,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0157",
      "name": "冯勇",
      "unit": "U003",
      "ptype": "tower",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-10-09",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0158",
      "name": "郭霞",
      "unit": "U003",
      "ptype": "tower",
      "city": "320300",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2026-02-20",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0159",
      "name": "陶倩",
      "unit": "U003",
      "ptype": "tower",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-05-27",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0160",
      "name": "韦杰",
      "unit": "U003",
      "ptype": "tower",
      "city": "320500",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-11-07",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0161",
      "name": "吕华",
      "unit": "U003",
      "ptype": "tower",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-07-04",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0162",
      "name": "严浩",
      "unit": "U003",
      "ptype": "tower",
      "city": "320500",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-12-23",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0163",
      "name": "覃佳",
      "unit": "U003",
      "ptype": "tower",
      "city": "320500",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-01-24",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0164",
      "name": "秦康",
      "unit": "U003",
      "ptype": "tower",
      "city": "320500",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-09-15",
      "onJob": true,
      "section": "B003",
      "contract": "C003"
    },
    {
      "id": "S0165",
      "name": "肖霞",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2026-07-27",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0166",
      "name": "侯波",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2027-02-07",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0167",
      "name": "杜帅",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-02-16",
      "onJob": false,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0168",
      "name": "尹艳",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2026-04-09",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0169",
      "name": "付龙",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2027-01-20",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0170",
      "name": "高波",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-07",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0171",
      "name": "姜成",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-09-10",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0172",
      "name": "林超",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-03-03",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0173",
      "name": "姚娟",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2028-06-17",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0174",
      "name": "金亮",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2026-08-22",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0175",
      "name": "吕楠",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2027-12-27",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0176",
      "name": "李华",
      "unit": "U004",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2027-09-22",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0177",
      "name": "武康",
      "unit": "U004",
      "ptype": "integrated",
      "city": "321100",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2028-08-17",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0178",
      "name": "陆斌",
      "unit": "U004",
      "ptype": "integrated",
      "city": "321100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-01-11",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0179",
      "name": "许艳",
      "unit": "U004",
      "ptype": "integrated",
      "city": "321100",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-01-29",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0180",
      "name": "杨岩",
      "unit": "U004",
      "ptype": "integrated",
      "city": "321100",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-12-11",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0181",
      "name": "彭海涛",
      "unit": "U004",
      "ptype": "integrated",
      "city": "321100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-11-12",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0182",
      "name": "韦武",
      "unit": "U004",
      "ptype": "integrated",
      "city": "321100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-06-30",
      "onJob": false,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0183",
      "name": "侯琳",
      "unit": "U004",
      "ptype": "integrated",
      "city": "321100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-07-25",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0184",
      "name": "田成",
      "unit": "U004",
      "ptype": "tower",
      "city": "320100",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-02-06",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0185",
      "name": "姚杰",
      "unit": "U004",
      "ptype": "tower",
      "city": "320100",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-07-13",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0186",
      "name": "史玉兰",
      "unit": "U004",
      "ptype": "tower",
      "city": "320100",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-10-26",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0187",
      "name": "周超",
      "unit": "U004",
      "ptype": "tower",
      "city": "320100",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-11-25",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0188",
      "name": "郑浩",
      "unit": "U004",
      "ptype": "tower",
      "city": "320100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-10-27",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0189",
      "name": "梁磊",
      "unit": "U004",
      "ptype": "tower",
      "city": "320200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-01-06",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0190",
      "name": "向宁",
      "unit": "U004",
      "ptype": "tower",
      "city": "320200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-07-08",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0191",
      "name": "汤帅",
      "unit": "U004",
      "ptype": "tower",
      "city": "320200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-02-12",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0192",
      "name": "向晨",
      "unit": "U004",
      "ptype": "tower",
      "city": "320200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-11-25",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0193",
      "name": "雷倩",
      "unit": "U004",
      "ptype": "tower",
      "city": "320400",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-05-09",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0194",
      "name": "闫建国",
      "unit": "U004",
      "ptype": "tower",
      "city": "320400",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-04-17",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0195",
      "name": "李霞",
      "unit": "U004",
      "ptype": "tower",
      "city": "320400",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-06-09",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0196",
      "name": "罗松",
      "unit": "U004",
      "ptype": "tower",
      "city": "320400",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-02-05",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0197",
      "name": "钱志强",
      "unit": "U004",
      "ptype": "tower",
      "city": "320400",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2026-12-30",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0198",
      "name": "崔洋",
      "unit": "U004",
      "ptype": "tower",
      "city": "320400",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-08-26",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0199",
      "name": "毛林",
      "unit": "U004",
      "ptype": "tower",
      "city": "320400",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-12-06",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0200",
      "name": "徐波",
      "unit": "U004",
      "ptype": "tower",
      "city": "320400",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-09-25",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0201",
      "name": "尹健",
      "unit": "U004",
      "ptype": "tower",
      "city": "320500",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-09-15",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0202",
      "name": "尹明",
      "unit": "U004",
      "ptype": "tower",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-02-14",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0203",
      "name": "于健",
      "unit": "U004",
      "ptype": "tower",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-18",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0204",
      "name": "蒋健",
      "unit": "U004",
      "ptype": "tower",
      "city": "320500",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-03-08",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0205",
      "name": "许伟",
      "unit": "U004",
      "ptype": "tower",
      "city": "320500",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-05-26",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0206",
      "name": "向建国",
      "unit": "U004",
      "ptype": "tower",
      "city": "320500",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-01-24",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0207",
      "name": "廖华",
      "unit": "U004",
      "ptype": "rectify",
      "city": "320500",
      "post": "焊工",
      "cert": "焊工证",
      "certExp": "2027-01-16",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0208",
      "name": "高娟",
      "unit": "U004",
      "ptype": "rectify",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-05-03",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0209",
      "name": "刘宁",
      "unit": "U004",
      "ptype": "rectify",
      "city": "320200",
      "post": "整治施工员",
      "cert": "登高证",
      "certExp": "2027-09-15",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0210",
      "name": "崔岩",
      "unit": "U004",
      "ptype": "rectify",
      "city": "320200",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-06-03",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0211",
      "name": "田洋",
      "unit": "U004",
      "ptype": "rectify",
      "city": "320600",
      "post": "焊工",
      "cert": "焊工证",
      "certExp": "2028-08-02",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0212",
      "name": "魏海涛",
      "unit": "U004",
      "ptype": "rectify",
      "city": "320600",
      "post": "整治施工员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0213",
      "name": "黄倩",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-10-08",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0214",
      "name": "姚岩",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "320300",
      "post": "现场负责人",
      "cert": "安全员证",
      "certExp": "2028-04-16",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0215",
      "name": "何勇",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "320700",
      "post": "现场负责人",
      "cert": "安全员证",
      "certExp": "2028-09-15",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0216",
      "name": "范红梅",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "320700",
      "post": "司索工",
      "cert": "司索证",
      "certExp": "2028-10-14",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0217",
      "name": "吕浩",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "320800",
      "post": "拆塔作业员",
      "cert": "登高证",
      "certExp": "2028-02-13",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0218",
      "name": "郑军",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "320800",
      "post": "拆塔作业员",
      "cert": "登高证",
      "certExp": "2028-04-07",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0219",
      "name": "郑倩",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "321000",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-09-23",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0220",
      "name": "江红梅",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "321000",
      "post": "司索工",
      "cert": "司索证",
      "certExp": "2027-05-26",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0221",
      "name": "汤军",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "321000",
      "post": "拆塔作业员",
      "cert": "登高证",
      "certExp": "2028-12-04",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0222",
      "name": "郝鹏",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "321300",
      "post": "司索工",
      "cert": "司索证",
      "certExp": "2027-01-01",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0223",
      "name": "蔡鑫",
      "unit": "U004",
      "ptype": "dismantle",
      "city": "321300",
      "post": "司索工",
      "cert": "司索证",
      "certExp": "2028-10-12",
      "onJob": true,
      "section": "B004",
      "contract": "C004"
    },
    {
      "id": "S0224",
      "name": "姚林",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-08-23",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0225",
      "name": "龙梅",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-10-23",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0226",
      "name": "魏伟",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-06-07",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0227",
      "name": "闫杰",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-08-22",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0228",
      "name": "黄飞",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-10-05",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0229",
      "name": "胡玉兰",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2027-01-15",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0230",
      "name": "朱斌",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-07-05",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0231",
      "name": "韩峰",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-02-14",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0232",
      "name": "孟斌",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-12-12",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0233",
      "name": "高成",
      "unit": "U005",
      "ptype": "integrated",
      "city": "321200",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-02-10",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0234",
      "name": "宋勇",
      "unit": "U005",
      "ptype": "tower",
      "city": "320100",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-09-21",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0235",
      "name": "姚玉兰",
      "unit": "U005",
      "ptype": "tower",
      "city": "320100",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-08-11",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0236",
      "name": "邱峰",
      "unit": "U005",
      "ptype": "tower",
      "city": "320100",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2026-12-05",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0237",
      "name": "钟宇",
      "unit": "U005",
      "ptype": "tower",
      "city": "320100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-05-06",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0238",
      "name": "郝桂英",
      "unit": "U005",
      "ptype": "tower",
      "city": "320600",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2026-12-11",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0239",
      "name": "毛成",
      "unit": "U005",
      "ptype": "tower",
      "city": "320600",
      "post": "铁塔维护员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0240",
      "name": "崔成",
      "unit": "U005",
      "ptype": "tower",
      "city": "320600",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-01-07",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0241",
      "name": "邱红梅",
      "unit": "U005",
      "ptype": "tower",
      "city": "320600",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-04-30",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0242",
      "name": "侯峰",
      "unit": "U005",
      "ptype": "tower",
      "city": "320600",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-08-04",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0243",
      "name": "黎平",
      "unit": "U005",
      "ptype": "tower",
      "city": "320600",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-12-17",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0244",
      "name": "胡志强",
      "unit": "U005",
      "ptype": "tower",
      "city": "320900",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-07-12",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0245",
      "name": "崔康",
      "unit": "U005",
      "ptype": "tower",
      "city": "320900",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-07-19",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0246",
      "name": "苏宇",
      "unit": "U005",
      "ptype": "tower",
      "city": "320900",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-07-16",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0247",
      "name": "赵勇",
      "unit": "U005",
      "ptype": "tower",
      "city": "320900",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-04-29",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0248",
      "name": "谭晨",
      "unit": "U005",
      "ptype": "tower",
      "city": "320900",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-04-07",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0249",
      "name": "袁超",
      "unit": "U005",
      "ptype": "tower",
      "city": "321100",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-10-30",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0250",
      "name": "卢建国",
      "unit": "U005",
      "ptype": "tower",
      "city": "321100",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2026-12-29",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0251",
      "name": "江海涛",
      "unit": "U005",
      "ptype": "tower",
      "city": "321100",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-11-22",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0252",
      "name": "孔刚",
      "unit": "U005",
      "ptype": "tower",
      "city": "321100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-09-26",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0253",
      "name": "熊桂英",
      "unit": "U005",
      "ptype": "tower",
      "city": "321200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2026-05-18",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0254",
      "name": "韦倩",
      "unit": "U005",
      "ptype": "tower",
      "city": "321200",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2026-12-30",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0255",
      "name": "陶华",
      "unit": "U005",
      "ptype": "tower",
      "city": "321200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2026-02-21",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0256",
      "name": "赵志强",
      "unit": "U005",
      "ptype": "tower",
      "city": "321200",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-01-11",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0257",
      "name": "罗磊",
      "unit": "U005",
      "ptype": "tower",
      "city": "321200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-04-28",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0258",
      "name": "吕武",
      "unit": "U005",
      "ptype": "tower",
      "city": "321200",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-04-21",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0259",
      "name": "沈刚",
      "unit": "U005",
      "ptype": "tower",
      "city": "321200",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-02-05",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0260",
      "name": "杨佳",
      "unit": "U005",
      "ptype": "rectify",
      "city": "320100",
      "post": "整治施工员",
      "cert": "登高证",
      "certExp": "2027-04-04",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0261",
      "name": "朱华",
      "unit": "U005",
      "ptype": "rectify",
      "city": "321100",
      "post": "焊工",
      "cert": "焊工证",
      "certExp": "2027-02-03",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0262",
      "name": "石霞",
      "unit": "U005",
      "ptype": "rectify",
      "city": "320400",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-04-07",
      "onJob": true,
      "section": "B005",
      "contract": "C005"
    },
    {
      "id": "S0263",
      "name": "徐志强",
      "unit": "U006",
      "ptype": "integrated",
      "city": "320600",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2026-12-28",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0264",
      "name": "刘敏",
      "unit": "U006",
      "ptype": "integrated",
      "city": "320600",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2027-10-18",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0265",
      "name": "梁军",
      "unit": "U006",
      "ptype": "integrated",
      "city": "320600",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2026-04-09",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0266",
      "name": "雷梅",
      "unit": "U006",
      "ptype": "integrated",
      "city": "320600",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2027-11-23",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0267",
      "name": "姜霞",
      "unit": "U006",
      "ptype": "integrated",
      "city": "320600",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-10",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0268",
      "name": "肖峰",
      "unit": "U006",
      "ptype": "integrated",
      "city": "320600",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2027-09-02",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0269",
      "name": "姜林",
      "unit": "U006",
      "ptype": "integrated",
      "city": "320600",
      "post": "资料员",
      "cert": "无",
      "certExp": "",
      "onJob": false,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0270",
      "name": "罗雪",
      "unit": "U006",
      "ptype": "tower",
      "city": "320200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-09-30",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0271",
      "name": "刘佳",
      "unit": "U006",
      "ptype": "tower",
      "city": "320200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-05-01",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0272",
      "name": "袁雪",
      "unit": "U006",
      "ptype": "tower",
      "city": "320200",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-03-02",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0273",
      "name": "向林",
      "unit": "U006",
      "ptype": "tower",
      "city": "320200",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-05-29",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0274",
      "name": "邹波",
      "unit": "U006",
      "ptype": "tower",
      "city": "320200",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-04-29",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0275",
      "name": "李帅",
      "unit": "U006",
      "ptype": "tower",
      "city": "320200",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-08-16",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0276",
      "name": "邓康",
      "unit": "U006",
      "ptype": "tower",
      "city": "320800",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-08-20",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0277",
      "name": "孔平",
      "unit": "U006",
      "ptype": "tower",
      "city": "320800",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-09-15",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0278",
      "name": "彭宁",
      "unit": "U006",
      "ptype": "tower",
      "city": "320800",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-01-01",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0279",
      "name": "汪宇",
      "unit": "U006",
      "ptype": "tower",
      "city": "320800",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-07-10",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0280",
      "name": "姚建国",
      "unit": "U006",
      "ptype": "tower",
      "city": "320800",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-01-29",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0281",
      "name": "梁明",
      "unit": "U006",
      "ptype": "tower",
      "city": "320800",
      "post": "铁塔维护员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0282",
      "name": "陶晨",
      "unit": "U006",
      "ptype": "tower",
      "city": "321200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2026-06-30",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0283",
      "name": "石建国",
      "unit": "U006",
      "ptype": "tower",
      "city": "321200",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-09-18",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0284",
      "name": "陈平",
      "unit": "U006",
      "ptype": "tower",
      "city": "321200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-07-28",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0285",
      "name": "龙帅",
      "unit": "U006",
      "ptype": "tower",
      "city": "321200",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-09-15",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0286",
      "name": "顾波",
      "unit": "U006",
      "ptype": "tower",
      "city": "321200",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-12-03",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0287",
      "name": "韦宁",
      "unit": "U006",
      "ptype": "tower",
      "city": "321200",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-02-08",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0288",
      "name": "廖晨",
      "unit": "U006",
      "ptype": "tower",
      "city": "321200",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-01-11",
      "onJob": true,
      "section": "B006",
      "contract": "C006"
    },
    {
      "id": "S0289",
      "name": "邵凤",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-12-02",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0290",
      "name": "武梅",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-05-23",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0291",
      "name": "谭峰",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320300",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-06-04",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0292",
      "name": "方凤",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320300",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-02-21",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0293",
      "name": "万倩",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-12-13",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0294",
      "name": "谢桂英",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320300",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2027-10-08",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0295",
      "name": "郑林",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320300",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-08-16",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0296",
      "name": "韦磊",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2026-09-17",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0297",
      "name": "孟平",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "基站维护员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0298",
      "name": "林梅",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-06-21",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0299",
      "name": "熊明",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2027-01-01",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0300",
      "name": "汤倩",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2027-01-17",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0301",
      "name": "郑康",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-08-18",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0302",
      "name": "田磊",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "基站维护员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0303",
      "name": "蒋宇",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-07-22",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0304",
      "name": "袁康",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2028-10-15",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0305",
      "name": "严海涛",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-11-15",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0306",
      "name": "武飞",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320400",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-02-18",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0307",
      "name": "夏斌",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320800",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-03-24",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0308",
      "name": "顾华",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320800",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2027-02-22",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0309",
      "name": "付飞",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320800",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2027-02-01",
      "onJob": false,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0310",
      "name": "闫飞",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320800",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2027-04-02",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0311",
      "name": "莫磊",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320800",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2027-12-05",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0312",
      "name": "梁静",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320800",
      "post": "综合维护员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0313",
      "name": "方超",
      "unit": "U007",
      "ptype": "integrated",
      "city": "320800",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-01-28",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0314",
      "name": "王松",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2026-09-21",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0315",
      "name": "王刚",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-06-17",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0316",
      "name": "贺志强",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2028-02-08",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0317",
      "name": "于宁",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-05-27",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0318",
      "name": "方楠",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-04-01",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0319",
      "name": "胡平",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-12-24",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0320",
      "name": "覃志强",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-12-31",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0321",
      "name": "宋刚",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-10-23",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0322",
      "name": "许宁",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-03-23",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0323",
      "name": "戴伟",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2027-07-07",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0324",
      "name": "谭军",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-10-31",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0325",
      "name": "覃杰",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-05-25",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0326",
      "name": "宋宁",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321100",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-01-11",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0327",
      "name": "闫鑫",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-09-03",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0328",
      "name": "莫敏",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-11-10",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0329",
      "name": "王艳",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-02-15",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0330",
      "name": "闫洋",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-12-05",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0331",
      "name": "宋建国",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2027-11-12",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0332",
      "name": "韩倩",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2027-02-12",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0333",
      "name": "高晨",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-05-03",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0334",
      "name": "毛波",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-12-26",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0335",
      "name": "马明",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2026-08-11",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0336",
      "name": "谭佳",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2028-08-23",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0337",
      "name": "汤岩",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2028-11-07",
      "onJob": false,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0338",
      "name": "邹佳",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2026-08-21",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0339",
      "name": "覃健",
      "unit": "U007",
      "ptype": "integrated",
      "city": "321200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-03-04",
      "onJob": true,
      "section": "B007",
      "contract": "C007"
    },
    {
      "id": "S0340",
      "name": "肖松",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-02-16",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0341",
      "name": "钟龙",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-01-20",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0342",
      "name": "李明",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320100",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-12-01",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0343",
      "name": "江勇",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-07-01",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0344",
      "name": "段佳",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-11-08",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0345",
      "name": "陈海涛",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-01-17",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0346",
      "name": "魏红梅",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320100",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-10-04",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0347",
      "name": "薛玉兰",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320200",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2028-02-09",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0348",
      "name": "黄松",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-04-01",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0349",
      "name": "曾杰",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-10-20",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0350",
      "name": "薛武",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-09-22",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0351",
      "name": "杜秀英",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-11-30",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0352",
      "name": "肖成",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-06-11",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0353",
      "name": "向慧",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320200",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-05-20",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0354",
      "name": "曹慧",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-12-12",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0355",
      "name": "朱洋",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-09-17",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0356",
      "name": "蒋超",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-01-21",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0357",
      "name": "张飞",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-05-24",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0358",
      "name": "史佳",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2027-02-08",
      "onJob": false,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0359",
      "name": "于慧",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-05-16",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0360",
      "name": "余秀英",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-06-06",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0361",
      "name": "金琳",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2026-12-04",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0362",
      "name": "付海涛",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-04-06",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0363",
      "name": "金龙",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-09-24",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0364",
      "name": "蒋梅",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-10-04",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0365",
      "name": "唐浩",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-07-16",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0366",
      "name": "汪平",
      "unit": "U008",
      "ptype": "integrated",
      "city": "320900",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-08-19",
      "onJob": true,
      "section": "B008",
      "contract": "C008"
    },
    {
      "id": "S0367",
      "name": "许明",
      "unit": "U009",
      "ptype": "integrated",
      "city": "320100",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2026-12-24",
      "onJob": true,
      "section": "B009",
      "contract": "C009"
    },
    {
      "id": "S0368",
      "name": "曾桂英",
      "unit": "U009",
      "ptype": "integrated",
      "city": "320100",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-09-23",
      "onJob": true,
      "section": "B009",
      "contract": "C009"
    },
    {
      "id": "S0369",
      "name": "付志强",
      "unit": "U009",
      "ptype": "integrated",
      "city": "320100",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-10-14",
      "onJob": true,
      "section": "B009",
      "contract": "C009"
    },
    {
      "id": "S0370",
      "name": "孟杰",
      "unit": "U009",
      "ptype": "integrated",
      "city": "320100",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-12-26",
      "onJob": true,
      "section": "B009",
      "contract": "C009"
    },
    {
      "id": "S0371",
      "name": "宋峰",
      "unit": "U009",
      "ptype": "integrated",
      "city": "320100",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2027-02-13",
      "onJob": true,
      "section": "B009",
      "contract": "C009"
    },
    {
      "id": "S0372",
      "name": "苏斌",
      "unit": "U009",
      "ptype": "integrated",
      "city": "320100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-08-31",
      "onJob": true,
      "section": "B009",
      "contract": "C009"
    },
    {
      "id": "S0373",
      "name": "肖帅",
      "unit": "U009",
      "ptype": "integrated",
      "city": "320100",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-05-30",
      "onJob": true,
      "section": "B009",
      "contract": "C009"
    },
    {
      "id": "S0374",
      "name": "罗佳",
      "unit": "U009",
      "ptype": "integrated",
      "city": "320100",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-06-14",
      "onJob": true,
      "section": "B009",
      "contract": "C009"
    },
    {
      "id": "S0375",
      "name": "胡龙",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-09-30",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0376",
      "name": "唐健",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-12-31",
      "onJob": false,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0377",
      "name": "胡倩",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320200",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2026-02-02",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0378",
      "name": "莫桂英",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320200",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-08-06",
      "onJob": false,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0379",
      "name": "熊鹏",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320200",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-08-07",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0380",
      "name": "汪杰",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320200",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-10-06",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0381",
      "name": "雷玉兰",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320200",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2028-06-16",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0382",
      "name": "杨杰",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320400",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-01-10",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0383",
      "name": "姚凤",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320400",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-05-28",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0384",
      "name": "邵磊",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320400",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-12-31",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0385",
      "name": "王勇",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320400",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-05-15",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0386",
      "name": "廖平",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320400",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2027-09-25",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0387",
      "name": "武桂英",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320400",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-10-26",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0388",
      "name": "邹红梅",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320400",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-04-22",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0389",
      "name": "蒋楠",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320400",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2027-12-23",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0390",
      "name": "蒋军",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320400",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2028-05-29",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0391",
      "name": "叶霞",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2028-11-22",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0392",
      "name": "周凤",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-07-06",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0393",
      "name": "吕军",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-05-05",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0394",
      "name": "沈慧",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-10-13",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0395",
      "name": "蔡霞",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-06-29",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0396",
      "name": "钟林",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-09-14",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0397",
      "name": "余文",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-02-06",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0398",
      "name": "孔琳",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2026-06-30",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0399",
      "name": "魏晨",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-12-02",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0400",
      "name": "徐松",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-11-01",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0401",
      "name": "苏玉兰",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-08",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0402",
      "name": "汤波",
      "unit": "U010",
      "ptype": "integrated",
      "city": "320700",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-12-23",
      "onJob": true,
      "section": "B010",
      "contract": "C010"
    },
    {
      "id": "S0403",
      "name": "卢志强",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2026-12-02",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0404",
      "name": "莫鹏",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-08-25",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0405",
      "name": "肖佳",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-06-04",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0406",
      "name": "钟敏",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-10-07",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0407",
      "name": "付健",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2028-08-08",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0408",
      "name": "戴武",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-12-21",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0409",
      "name": "肖雪",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-12-06",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0410",
      "name": "薛帅",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "项目管理员",
      "cert": "电工证",
      "certExp": "2028-02-01",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0411",
      "name": "赵涛",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2027-07-10",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0412",
      "name": "陶慧",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-07-15",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0413",
      "name": "胡勇",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320500",
      "post": "基站维护员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0414",
      "name": "魏建国",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-12-24",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0415",
      "name": "田峰",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-12-26",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0416",
      "name": "陈浩",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-04-13",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0417",
      "name": "崔霞",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2026-12-08",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0418",
      "name": "覃波",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2026-12-06",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0419",
      "name": "孟峰",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2026-12-14",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0420",
      "name": "陆华",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-11-22",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0421",
      "name": "梁鹏",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-07-11",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0422",
      "name": "向洋",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-01-18",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0423",
      "name": "姜鑫",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-04-17",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0424",
      "name": "邓文",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-09-17",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0425",
      "name": "于成",
      "unit": "U011",
      "ptype": "integrated",
      "city": "320800",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-08-06",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0426",
      "name": "任洋",
      "unit": "U011",
      "ptype": "integrated",
      "city": "321300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-07-22",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0427",
      "name": "陶鹏",
      "unit": "U011",
      "ptype": "integrated",
      "city": "321300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-04-29",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0428",
      "name": "魏梅",
      "unit": "U011",
      "ptype": "integrated",
      "city": "321300",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-11-27",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0429",
      "name": "谭鑫",
      "unit": "U011",
      "ptype": "integrated",
      "city": "321300",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-10-21",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0430",
      "name": "付文",
      "unit": "U011",
      "ptype": "integrated",
      "city": "321300",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-12-03",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0431",
      "name": "蔡红梅",
      "unit": "U011",
      "ptype": "integrated",
      "city": "321300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-04-06",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0432",
      "name": "戴军",
      "unit": "U011",
      "ptype": "integrated",
      "city": "321300",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2028-01-25",
      "onJob": true,
      "section": "B011",
      "contract": "C011"
    },
    {
      "id": "S0433",
      "name": "朱磊",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2028-01-24",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0434",
      "name": "唐龙",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-12-17",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0435",
      "name": "韩杰",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-09-29",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0436",
      "name": "吴艳",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-05-12",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0437",
      "name": "史静",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2027-02-20",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0438",
      "name": "钱琳",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-03-14",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0439",
      "name": "贾琳",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-03-02",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0440",
      "name": "范洋",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-12-17",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0441",
      "name": "陆建国",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-06-17",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0442",
      "name": "蒋志强",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2027-09-06",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0443",
      "name": "侯斌",
      "unit": "U012",
      "ptype": "integrated",
      "city": "320300",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-03-22",
      "onJob": true,
      "section": "B012",
      "contract": "C012"
    },
    {
      "id": "S0444",
      "name": "武亮",
      "unit": "U013",
      "ptype": "integrated",
      "city": "320900",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-10-24",
      "onJob": true,
      "section": "B013",
      "contract": "C013"
    },
    {
      "id": "S0445",
      "name": "曾超",
      "unit": "U013",
      "ptype": "integrated",
      "city": "320900",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2026-05-11",
      "onJob": true,
      "section": "B013",
      "contract": "C013"
    },
    {
      "id": "S0446",
      "name": "罗桂英",
      "unit": "U013",
      "ptype": "integrated",
      "city": "320900",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-02-09",
      "onJob": true,
      "section": "B013",
      "contract": "C013"
    },
    {
      "id": "S0447",
      "name": "罗飞",
      "unit": "U013",
      "ptype": "integrated",
      "city": "320900",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-01-06",
      "onJob": true,
      "section": "B013",
      "contract": "C013"
    },
    {
      "id": "S0448",
      "name": "戴红梅",
      "unit": "U013",
      "ptype": "integrated",
      "city": "320900",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2028-01-26",
      "onJob": true,
      "section": "B013",
      "contract": "C013"
    },
    {
      "id": "S0449",
      "name": "秦勇",
      "unit": "U013",
      "ptype": "integrated",
      "city": "320900",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-04-18",
      "onJob": true,
      "section": "B013",
      "contract": "C013"
    },
    {
      "id": "S0450",
      "name": "彭倩",
      "unit": "U013",
      "ptype": "integrated",
      "city": "320900",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2027-07-28",
      "onJob": true,
      "section": "B013",
      "contract": "C013"
    },
    {
      "id": "S0451",
      "name": "严宇",
      "unit": "U013",
      "ptype": "integrated",
      "city": "320900",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-04-16",
      "onJob": true,
      "section": "B013",
      "contract": "C013"
    },
    {
      "id": "S0452",
      "name": "汤建国",
      "unit": "U013",
      "ptype": "integrated",
      "city": "320900",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-04-13",
      "onJob": true,
      "section": "B013",
      "contract": "C013"
    },
    {
      "id": "S0453",
      "name": "孟林",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2027-04-06",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0454",
      "name": "闫龙",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "项目管理员",
      "cert": "安全员证",
      "certExp": "2028-02-05",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0455",
      "name": "金艳",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2026-04-21",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0456",
      "name": "薛康",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-05-07",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0457",
      "name": "谢斌",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-10-19",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0458",
      "name": "邓成",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2027-08-23",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0459",
      "name": "周杰",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2028-04-14",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0460",
      "name": "侯松",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2028-11-28",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0461",
      "name": "黎松",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2027-11-12",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0462",
      "name": "方杰",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "线路维护员",
      "cert": "电工证",
      "certExp": "2028-12-23",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0463",
      "name": "韩志强",
      "unit": "U014",
      "ptype": "integrated",
      "city": "321000",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-07-10",
      "onJob": true,
      "section": "B014",
      "contract": "C014"
    },
    {
      "id": "S0464",
      "name": "宋红梅",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "项目管理员",
      "cert": "无",
      "certExp": "",
      "onJob": false,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0465",
      "name": "赵雪",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-04",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0466",
      "name": "方文",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "项目管理员",
      "cert": "登高证",
      "certExp": "2028-05-21",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0467",
      "name": "汪岩",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-09-29",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0468",
      "name": "蒋岩",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "资料员",
      "cert": "登高证",
      "certExp": "2028-06-08",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0469",
      "name": "廖亮",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-07-31",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0470",
      "name": "袁海涛",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-07-30",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0471",
      "name": "余雪",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-12-26",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0472",
      "name": "沈秀英",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "综合维护员",
      "cert": "电工证",
      "certExp": "2028-02-22",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0473",
      "name": "冯健",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "基站维护员",
      "cert": "电工证",
      "certExp": "2027-08-18",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0474",
      "name": "王龙",
      "unit": "U015",
      "ptype": "integrated",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-03-06",
      "onJob": true,
      "section": "B015",
      "contract": "C015"
    },
    {
      "id": "S0475",
      "name": "顾静",
      "unit": "U016",
      "ptype": "tower",
      "city": "320800",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-08-22",
      "onJob": true,
      "section": "B016",
      "contract": "C016"
    },
    {
      "id": "S0476",
      "name": "肖梅",
      "unit": "U016",
      "ptype": "tower",
      "city": "320800",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-08-07",
      "onJob": true,
      "section": "B016",
      "contract": "C016"
    },
    {
      "id": "S0477",
      "name": "覃玉兰",
      "unit": "U016",
      "ptype": "tower",
      "city": "320800",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-12-13",
      "onJob": true,
      "section": "B016",
      "contract": "C016"
    },
    {
      "id": "S0478",
      "name": "覃成",
      "unit": "U016",
      "ptype": "tower",
      "city": "320800",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-03-03",
      "onJob": true,
      "section": "B016",
      "contract": "C016"
    },
    {
      "id": "S0479",
      "name": "郝楠",
      "unit": "U016",
      "ptype": "tower",
      "city": "320800",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-11-11",
      "onJob": true,
      "section": "B016",
      "contract": "C016"
    },
    {
      "id": "S0480",
      "name": "徐林",
      "unit": "U016",
      "ptype": "tower",
      "city": "320800",
      "post": "铁塔维护员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B016",
      "contract": "C016"
    },
    {
      "id": "S0481",
      "name": "罗平",
      "unit": "U016",
      "ptype": "tower",
      "city": "320800",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-19",
      "onJob": true,
      "section": "B016",
      "contract": "C016"
    },
    {
      "id": "S0482",
      "name": "余松",
      "unit": "U016",
      "ptype": "tower",
      "city": "320800",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2026-10-31",
      "onJob": true,
      "section": "B016",
      "contract": "C016"
    },
    {
      "id": "S0483",
      "name": "江宇",
      "unit": "U017",
      "ptype": "tower",
      "city": "320700",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-07-27",
      "onJob": true,
      "section": "B017",
      "contract": "C017"
    },
    {
      "id": "S0484",
      "name": "徐龙",
      "unit": "U017",
      "ptype": "tower",
      "city": "320700",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2026-12-26",
      "onJob": true,
      "section": "B017",
      "contract": "C017"
    },
    {
      "id": "S0485",
      "name": "夏勇",
      "unit": "U017",
      "ptype": "tower",
      "city": "320700",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-09-14",
      "onJob": true,
      "section": "B017",
      "contract": "C017"
    },
    {
      "id": "S0486",
      "name": "许红梅",
      "unit": "U017",
      "ptype": "tower",
      "city": "320700",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-04-02",
      "onJob": true,
      "section": "B017",
      "contract": "C017"
    },
    {
      "id": "S0487",
      "name": "龚凤",
      "unit": "U017",
      "ptype": "tower",
      "city": "320700",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-06-06",
      "onJob": true,
      "section": "B017",
      "contract": "C017"
    },
    {
      "id": "S0488",
      "name": "郝静",
      "unit": "U018",
      "ptype": "tower",
      "city": "320600",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-04-16",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0489",
      "name": "闫成",
      "unit": "U018",
      "ptype": "tower",
      "city": "320600",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-10-27",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0490",
      "name": "孔红梅",
      "unit": "U018",
      "ptype": "tower",
      "city": "320600",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2026-12-27",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0491",
      "name": "范娟",
      "unit": "U018",
      "ptype": "tower",
      "city": "320600",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-12-05",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0492",
      "name": "罗健",
      "unit": "U018",
      "ptype": "tower",
      "city": "320600",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2026-07-08",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0493",
      "name": "肖波",
      "unit": "U018",
      "ptype": "tower",
      "city": "320600",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2026-12-25",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0494",
      "name": "龚磊",
      "unit": "U018",
      "ptype": "tower",
      "city": "320600",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-06-09",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0495",
      "name": "钱峰",
      "unit": "U018",
      "ptype": "tower",
      "city": "320700",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-05-21",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0496",
      "name": "汪磊",
      "unit": "U018",
      "ptype": "tower",
      "city": "320700",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-10-04",
      "onJob": false,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0497",
      "name": "史波",
      "unit": "U018",
      "ptype": "tower",
      "city": "320700",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-10-05",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0498",
      "name": "龚龙",
      "unit": "U018",
      "ptype": "tower",
      "city": "320700",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2026-06-29",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0499",
      "name": "韩浩",
      "unit": "U018",
      "ptype": "tower",
      "city": "320700",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-02-13",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0500",
      "name": "周倩",
      "unit": "U018",
      "ptype": "tower",
      "city": "320700",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2028-02-12",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0501",
      "name": "谢超",
      "unit": "U018",
      "ptype": "tower",
      "city": "320700",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-02-09",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0502",
      "name": "黎佳",
      "unit": "U018",
      "ptype": "tower",
      "city": "320900",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2026-12-23",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0503",
      "name": "姜宁",
      "unit": "U018",
      "ptype": "tower",
      "city": "320900",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-01-28",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0504",
      "name": "郑梅",
      "unit": "U018",
      "ptype": "tower",
      "city": "320900",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-08-08",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0505",
      "name": "余洋",
      "unit": "U018",
      "ptype": "tower",
      "city": "320900",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-01-02",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0506",
      "name": "魏岩",
      "unit": "U018",
      "ptype": "tower",
      "city": "320900",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-06-01",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0507",
      "name": "夏峰",
      "unit": "U018",
      "ptype": "tower",
      "city": "320900",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-02-01",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0508",
      "name": "潘晨",
      "unit": "U018",
      "ptype": "tower",
      "city": "320900",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-07-09",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0509",
      "name": "夏红梅",
      "unit": "U018",
      "ptype": "tower",
      "city": "321000",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-02-08",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0510",
      "name": "李龙",
      "unit": "U018",
      "ptype": "tower",
      "city": "321000",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-05-20",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0511",
      "name": "陶飞",
      "unit": "U018",
      "ptype": "tower",
      "city": "321000",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-05-29",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0512",
      "name": "钱松",
      "unit": "U018",
      "ptype": "tower",
      "city": "321000",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2027-12-23",
      "onJob": false,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0513",
      "name": "冯洋",
      "unit": "U018",
      "ptype": "tower",
      "city": "321000",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2027-12-03",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0514",
      "name": "贺梅",
      "unit": "U018",
      "ptype": "tower",
      "city": "321000",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-04-14",
      "onJob": true,
      "section": "B018",
      "contract": "C018"
    },
    {
      "id": "S0515",
      "name": "宋楠",
      "unit": "U019",
      "ptype": "tower",
      "city": "320100",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-12-03",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0516",
      "name": "张成",
      "unit": "U019",
      "ptype": "tower",
      "city": "320100",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-06-12",
      "onJob": false,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0517",
      "name": "江玉兰",
      "unit": "U019",
      "ptype": "tower",
      "city": "320100",
      "post": "项目经理",
      "cert": "安全员证",
      "certExp": "2028-04-13",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0518",
      "name": "闫宁",
      "unit": "U019",
      "ptype": "tower",
      "city": "320100",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-04-18",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0519",
      "name": "贺艳",
      "unit": "U019",
      "ptype": "tower",
      "city": "320100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-05-15",
      "onJob": false,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0520",
      "name": "郭静",
      "unit": "U019",
      "ptype": "tower",
      "city": "320100",
      "post": "铁塔维护员",
      "cert": "登高证",
      "certExp": "2026-03-02",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0521",
      "name": "罗娟",
      "unit": "U019",
      "ptype": "tower",
      "city": "320300",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2027-02-17",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0522",
      "name": "邓宁",
      "unit": "U019",
      "ptype": "tower",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-04-05",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0523",
      "name": "董志强",
      "unit": "U019",
      "ptype": "tower",
      "city": "320300",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-02-02",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0524",
      "name": "肖秀英",
      "unit": "U019",
      "ptype": "tower",
      "city": "320300",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2028-02-24",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0525",
      "name": "魏艳",
      "unit": "U019",
      "ptype": "tower",
      "city": "320300",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-03-11",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0526",
      "name": "杜慧",
      "unit": "U019",
      "ptype": "tower",
      "city": "321300",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2026-12-01",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0527",
      "name": "莫宁",
      "unit": "U019",
      "ptype": "tower",
      "city": "321300",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-04-04",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0528",
      "name": "钟明",
      "unit": "U019",
      "ptype": "tower",
      "city": "321300",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-02-15",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0529",
      "name": "黄涛",
      "unit": "U019",
      "ptype": "tower",
      "city": "321300",
      "post": "登高作业员",
      "cert": "登高证",
      "certExp": "2028-02-01",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0530",
      "name": "曹斌",
      "unit": "U019",
      "ptype": "tower",
      "city": "321300",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2027-09-13",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0531",
      "name": "黎娟",
      "unit": "U019",
      "ptype": "tower",
      "city": "321300",
      "post": "登高作业员",
      "cert": "无",
      "certExp": "",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0532",
      "name": "廖斌",
      "unit": "U019",
      "ptype": "tower",
      "city": "321300",
      "post": "塔工",
      "cert": "登高证",
      "certExp": "2026-08-14",
      "onJob": true,
      "section": "B019",
      "contract": "C019"
    },
    {
      "id": "S0533",
      "name": "覃磊",
      "unit": "U020",
      "ptype": "rectify",
      "city": "320300",
      "post": "资料员",
      "cert": "安全员证",
      "certExp": "2026-12-25",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0534",
      "name": "龚刚",
      "unit": "U020",
      "ptype": "rectify",
      "city": "320300",
      "post": "整治施工员",
      "cert": "登高证",
      "certExp": "2028-02-13",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0535",
      "name": "夏海涛",
      "unit": "U020",
      "ptype": "rectify",
      "city": "320300",
      "post": "整治施工员",
      "cert": "登高证",
      "certExp": "2028-07-31",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0536",
      "name": "叶梅",
      "unit": "U020",
      "ptype": "rectify",
      "city": "321300",
      "post": "焊工",
      "cert": "焊工证",
      "certExp": "2028-03-22",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0537",
      "name": "夏康",
      "unit": "U020",
      "ptype": "rectify",
      "city": "321300",
      "post": "焊工",
      "cert": "焊工证",
      "certExp": "2026-03-27",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0538",
      "name": "江建国",
      "unit": "U020",
      "ptype": "rectify",
      "city": "321300",
      "post": "资料员",
      "cert": "电工证",
      "certExp": "2028-05-16",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0539",
      "name": "顾鹏",
      "unit": "U020",
      "ptype": "rectify",
      "city": "320700",
      "post": "整治施工员",
      "cert": "登高证",
      "certExp": "2027-04-23",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0540",
      "name": "李武",
      "unit": "U020",
      "ptype": "rectify",
      "city": "320700",
      "post": "焊工",
      "cert": "焊工证",
      "certExp": "2027-09-07",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0541",
      "name": "范华",
      "unit": "U020",
      "ptype": "rectify",
      "city": "320900",
      "post": "焊工",
      "cert": "焊工证",
      "certExp": "2027-07-14",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0542",
      "name": "钟勇",
      "unit": "U020",
      "ptype": "rectify",
      "city": "320900",
      "post": "整治施工员",
      "cert": "登高证",
      "certExp": "2028-06-17",
      "onJob": true,
      "section": "B020",
      "contract": "C020"
    },
    {
      "id": "S0543",
      "name": "李秀英",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2026-04-30",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0544",
      "name": "陶武",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320100",
      "post": "司索工",
      "cert": "司索证",
      "certExp": "2028-03-15",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0545",
      "name": "苏松",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320200",
      "post": "现场负责人",
      "cert": "安全员证",
      "certExp": "2027-08-13",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0546",
      "name": "杜刚",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320200",
      "post": "司索工",
      "cert": "司索证",
      "certExp": "2026-03-27",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0547",
      "name": "肖刚",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320200",
      "post": "司索工",
      "cert": "司索证",
      "certExp": "2027-11-21",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0548",
      "name": "武平",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320400",
      "post": "现场负责人",
      "cert": "安全员证",
      "certExp": "2028-12-29",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0549",
      "name": "金晨",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320400",
      "post": "拆塔作业员",
      "cert": "登高证",
      "certExp": "2028-05-08",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0550",
      "name": "姚宁",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320500",
      "post": "现场负责人",
      "cert": "安全员证",
      "certExp": "2028-12-25",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0551",
      "name": "蔡娟",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320500",
      "post": "拆塔作业员",
      "cert": "登高证",
      "certExp": "2028-10-13",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0552",
      "name": "吴林",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320600",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-07-01",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0553",
      "name": "向倩",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320600",
      "post": "拆塔作业员",
      "cert": "登高证",
      "certExp": "2027-12-19",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0554",
      "name": "段华",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "320600",
      "post": "司索工",
      "cert": "司索证",
      "certExp": "2028-05-21",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0555",
      "name": "廖岩",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "321100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2028-07-08",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0556",
      "name": "魏龙",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "321100",
      "post": "现场负责人",
      "cert": "安全员证",
      "certExp": "2027-06-13",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    },
    {
      "id": "S0557",
      "name": "顾凤",
      "unit": "U021",
      "ptype": "dismantle",
      "city": "321100",
      "post": "安全员",
      "cert": "安全员证",
      "certExp": "2027-04-24",
      "onJob": true,
      "section": "B021",
      "contract": "C021"
    }
  ],
  "notices": [
    {
      "period": "2026-11",
      "date": "2026-11-22",
      "city": "321300",
      "units": [
        "U019",
        "U020"
      ],
      "issues": 6,
      "rectifyRate": "90%",
      "problem": "隐患整改闭环资料缺失",
      "id": "N001",
      "status": "整改中",
      "deadline": "2026-11-30"
    },
    {
      "period": "2026-11",
      "date": "2026-11-28",
      "city": "321200",
      "units": [
        "U007"
      ],
      "issues": 1,
      "rectifyRate": "95%",
      "problem": "油机发电记录不规范",
      "id": "N002",
      "status": "整改中",
      "deadline": "2026-11-30"
    },
    {
      "period": "2026-11",
      "date": "2026-11-28",
      "city": "320600",
      "units": [
        "U018"
      ],
      "issues": 6,
      "rectifyRate": "95%",
      "problem": "现场安全交底记录不完整",
      "id": "N003",
      "status": "整改中",
      "deadline": "2026-11-30"
    },
    {
      "period": "2026-11",
      "date": "2026-11-28",
      "city": "320500",
      "units": [
        "U002",
        "U001"
      ],
      "issues": 3,
      "rectifyRate": "85%",
      "problem": "登高作业人员证件过期",
      "id": "N004",
      "status": "整改中",
      "deadline": "2026-11-30"
    },
    {
      "period": "2026-11",
      "date": "2026-11-28",
      "city": "320200",
      "units": [
        "U006",
        "U004"
      ],
      "issues": 6,
      "rectifyRate": "90%",
      "problem": "油机发电记录不规范",
      "id": "N005",
      "status": "整改中",
      "deadline": "2026-11-30"
    },
    {
      "period": "2026-11",
      "date": "2026-11-08",
      "city": "320100",
      "units": [
        "U005",
        "U008"
      ],
      "issues": 2,
      "rectifyRate": "80%",
      "problem": "隐患整改闭环资料缺失",
      "id": "N006",
      "status": "逾期",
      "deadline": "2026-11-30"
    },
    {
      "period": "2026-10",
      "date": "2026-10-28",
      "city": "321100",
      "units": [
        "U021"
      ],
      "issues": 3,
      "rectifyRate": "85%",
      "problem": "隐患整改闭环资料缺失",
      "id": "N007",
      "status": "整改中",
      "deadline": "2026-10-30"
    },
    {
      "period": "2026-10",
      "date": "2026-10-15",
      "city": "321000",
      "units": [
        "U018"
      ],
      "issues": 6,
      "rectifyRate": "90%",
      "problem": "现场安全交底记录不完整",
      "id": "N008",
      "status": "整改中",
      "deadline": "2026-10-30"
    },
    {
      "period": "2026-10",
      "date": "2026-10-15",
      "city": "320800",
      "units": [
        "U006",
        "U016"
      ],
      "issues": 2,
      "rectifyRate": "95%",
      "problem": "登高作业人员证件过期",
      "id": "N009",
      "status": "整改中",
      "deadline": "2026-10-30"
    },
    {
      "period": "2026-10",
      "date": "2026-10-28",
      "city": "320600",
      "units": [
        "U018",
        "U005"
      ],
      "issues": 1,
      "rectifyRate": "100%",
      "problem": "隐患整改闭环资料缺失",
      "id": "N010",
      "status": "已整改",
      "deadline": "2026-10-30"
    },
    {
      "period": "2026-10",
      "date": "2026-10-28",
      "city": "320400",
      "units": [
        "U021",
        "U002"
      ],
      "issues": 4,
      "rectifyRate": "95%",
      "problem": "代维人员到岗率不足",
      "id": "N011",
      "status": "整改中",
      "deadline": "2026-10-30"
    },
    {
      "period": "2026-10",
      "date": "2026-10-15",
      "city": "320300",
      "units": [
        "U007",
        "U019"
      ],
      "issues": 6,
      "rectifyRate": "80%",
      "problem": "隐患整改闭环资料缺失",
      "id": "N012",
      "status": "逾期",
      "deadline": "2026-10-30"
    },
    {
      "period": "2026-09",
      "date": "2026-09-08",
      "city": "321100",
      "units": [
        "U005",
        "U004"
      ],
      "issues": 5,
      "rectifyRate": "100%",
      "problem": "现场安全交底记录不完整",
      "id": "N013",
      "status": "已整改",
      "deadline": "2026-09-30"
    },
    {
      "period": "2026-09",
      "date": "2026-09-22",
      "city": "321000",
      "units": [
        "U014"
      ],
      "issues": 5,
      "rectifyRate": "75%",
      "problem": "油机发电记录不规范",
      "id": "N014",
      "status": "逾期",
      "deadline": "2026-09-30"
    },
    {
      "period": "2026-09",
      "date": "2026-09-15",
      "city": "320900",
      "units": [
        "U008"
      ],
      "issues": 1,
      "rectifyRate": "85%",
      "problem": "现场安全交底记录不完整",
      "id": "N015",
      "status": "整改中",
      "deadline": "2026-09-30"
    },
    {
      "period": "2026-09",
      "date": "2026-09-15",
      "city": "320100",
      "units": [
        "U009"
      ],
      "issues": 4,
      "rectifyRate": "85%",
      "problem": "登高作业人员证件过期",
      "id": "N016",
      "status": "整改中",
      "deadline": "2026-09-30"
    },
    {
      "period": "2026-08",
      "date": "2026-08-28",
      "city": "321100",
      "units": [
        "U007"
      ],
      "issues": 3,
      "rectifyRate": "95%",
      "problem": "油机发电记录不规范",
      "id": "N017",
      "status": "整改中",
      "deadline": "2026-08-30"
    },
    {
      "period": "2026-08",
      "date": "2026-08-08",
      "city": "320800",
      "units": [
        "U004"
      ],
      "issues": 4,
      "rectifyRate": "85%",
      "problem": "代维人员到岗率不足",
      "id": "N018",
      "status": "整改中",
      "deadline": "2026-08-30"
    },
    {
      "period": "2026-08",
      "date": "2026-08-08",
      "city": "320700",
      "units": [
        "U018"
      ],
      "issues": 3,
      "rectifyRate": "100%",
      "problem": "隐患整改闭环资料缺失",
      "id": "N019",
      "status": "已整改",
      "deadline": "2026-08-30"
    },
    {
      "period": "2026-08",
      "date": "2026-08-15",
      "city": "320500",
      "units": [
        "U021"
      ],
      "issues": 3,
      "rectifyRate": "100%",
      "problem": "隐患整改闭环资料缺失",
      "id": "N020",
      "status": "已整改",
      "deadline": "2026-08-30"
    },
    {
      "period": "2026-08",
      "date": "2026-08-15",
      "city": "320300",
      "units": [
        "U004",
        "U015"
      ],
      "issues": 6,
      "rectifyRate": "90%",
      "problem": "代维人员到岗率不足",
      "id": "N021",
      "status": "整改中",
      "deadline": "2026-08-30"
    },
    {
      "period": "2026-08",
      "date": "2026-08-28",
      "city": "320200",
      "units": [
        "U002"
      ],
      "issues": 4,
      "rectifyRate": "90%",
      "problem": "油机发电记录不规范",
      "id": "N022",
      "status": "整改中",
      "deadline": "2026-08-30"
    },
    {
      "period": "2026-08",
      "date": "2026-08-08",
      "city": "320100",
      "units": [
        "U004"
      ],
      "issues": 5,
      "rectifyRate": "95%",
      "problem": "登高作业人员证件过期",
      "id": "N023",
      "status": "整改中",
      "deadline": "2026-08-30"
    },
    {
      "period": "2026-07",
      "date": "2026-07-15",
      "city": "321300",
      "units": [
        "U020",
        "U001"
      ],
      "issues": 6,
      "rectifyRate": "85%",
      "problem": "代维人员到岗率不足",
      "id": "N024",
      "status": "整改中",
      "deadline": "2026-07-30"
    },
    {
      "period": "2026-07",
      "date": "2026-07-22",
      "city": "321200",
      "units": [
        "U002",
        "U007"
      ],
      "issues": 2,
      "rectifyRate": "90%",
      "problem": "现场安全交底记录不完整",
      "id": "N025",
      "status": "整改中",
      "deadline": "2026-07-30"
    },
    {
      "period": "2026-07",
      "date": "2026-07-28",
      "city": "320200",
      "units": [
        "U021",
        "U010"
      ],
      "issues": 4,
      "rectifyRate": "100%",
      "problem": "隐患整改闭环资料缺失",
      "id": "N026",
      "status": "已整改",
      "deadline": "2026-07-30"
    },
    {
      "period": "2026-06",
      "date": "2026-06-15",
      "city": "321200",
      "units": [
        "U005",
        "U002"
      ],
      "issues": 6,
      "rectifyRate": "80%",
      "problem": "登高作业人员证件过期",
      "id": "N027",
      "status": "逾期",
      "deadline": "2026-06-30"
    },
    {
      "period": "2026-06",
      "date": "2026-06-15",
      "city": "321000",
      "units": [
        "U004"
      ],
      "issues": 3,
      "rectifyRate": "90%",
      "problem": "现场安全交底记录不完整",
      "id": "N028",
      "status": "整改中",
      "deadline": "2026-06-30"
    },
    {
      "period": "2026-06",
      "date": "2026-06-28",
      "city": "320900",
      "units": [
        "U005"
      ],
      "issues": 2,
      "rectifyRate": "100%",
      "problem": "代维人员到岗率不足",
      "id": "N029",
      "status": "已整改",
      "deadline": "2026-06-30"
    },
    {
      "period": "2026-06",
      "date": "2026-06-08",
      "city": "320800",
      "units": [
        "U011"
      ],
      "issues": 3,
      "rectifyRate": "90%",
      "problem": "现场安全交底记录不完整",
      "id": "N030",
      "status": "整改中",
      "deadline": "2026-06-30"
    },
    {
      "period": "2026-06",
      "date": "2026-06-22",
      "city": "320700",
      "units": [
        "U003"
      ],
      "issues": 1,
      "rectifyRate": "85%",
      "problem": "登高作业人员证件过期",
      "id": "N031",
      "status": "整改中",
      "deadline": "2026-06-30"
    },
    {
      "period": "2026-06",
      "date": "2026-06-15",
      "city": "320500",
      "units": [
        "U001",
        "U002"
      ],
      "issues": 6,
      "rectifyRate": "80%",
      "problem": "现场安全交底记录不完整",
      "id": "N032",
      "status": "逾期",
      "deadline": "2026-06-30"
    },
    {
      "period": "2026-06",
      "date": "2026-06-08",
      "city": "320400",
      "units": [
        "U002",
        "U010"
      ],
      "issues": 1,
      "rectifyRate": "100%",
      "problem": "登高作业人员证件过期",
      "id": "N033",
      "status": "已整改",
      "deadline": "2026-06-30"
    },
    {
      "period": "2026-06",
      "date": "2026-06-28",
      "city": "320300",
      "units": [
        "U003"
      ],
      "issues": 3,
      "rectifyRate": "90%",
      "problem": "隐患整改闭环资料缺失",
      "id": "N034",
      "status": "整改中",
      "deadline": "2026-06-30"
    }
  ],
  "contracts": [
    {
      "id": "C001",
      "no": "JS-DW-2026-001",
      "unit": "U001",
      "title": "中邮建技术2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 860,
      "amountText": "860 万元",
      "section": "B001",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C002",
      "no": "JS-DW-2026-002",
      "unit": "U002",
      "title": "润建2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 1120,
      "amountText": "1120 万元",
      "section": "B002",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C003",
      "no": "JS-DW-2026-003",
      "unit": "U003",
      "title": "嘉环科技2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 638,
      "amountText": "638 万元",
      "section": "B003",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C004",
      "no": "JS-DW-2026-004",
      "unit": "U004",
      "title": "和勤通信技术2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 520,
      "amountText": "520 万元",
      "section": "B004",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C005",
      "no": "JS-DW-2026-005",
      "unit": "U005",
      "title": "广东长实通信科技2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 465,
      "amountText": "465 万元",
      "section": "B005",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C006",
      "no": "JS-DW-2026-006",
      "unit": "U006",
      "title": "超讯通信2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 465,
      "amountText": "465 万元",
      "section": "B006",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C007",
      "no": "JS-DW-2026-007",
      "unit": "U007",
      "title": "中通服网盈科技2026年度代维合同",
      "start": "2025-07-01",
      "end": "2026-06-30",
      "amount": 352,
      "amountText": "352 万元",
      "section": "B007",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C008",
      "no": "JS-DW-2026-008",
      "unit": "U008",
      "title": "中国通信建设第四工程局2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 860,
      "amountText": "860 万元",
      "section": "B008",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C009",
      "no": "JS-DW-2026-009",
      "unit": "U009",
      "title": "赛尔通信服务技术2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 1120,
      "amountText": "1120 万元",
      "section": "B009",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C010",
      "no": "JS-DW-2026-010",
      "unit": "U010",
      "title": "海纳实业控股集团2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 520,
      "amountText": "520 万元",
      "section": "B010",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C011",
      "no": "JS-DW-2026-011",
      "unit": "U011",
      "title": "江苏十方通信2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 352,
      "amountText": "352 万元",
      "section": "B011",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C012",
      "no": "JS-DW-2026-012",
      "unit": "U012",
      "title": "天津京信通信系统2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 1120,
      "amountText": "1120 万元",
      "section": "B012",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C013",
      "no": "JS-DW-2026-013",
      "unit": "U013",
      "title": "河南省通信工程局2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 638,
      "amountText": "638 万元",
      "section": "B013",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C014",
      "no": "JS-DW-2026-014",
      "unit": "U014",
      "title": "中时讯通信建设2026年度代维合同",
      "start": "2025-07-01",
      "end": "2026-06-30",
      "amount": 286,
      "amountText": "286 万元",
      "section": "B014",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C015",
      "no": "JS-DW-2026-015",
      "unit": "U015",
      "title": "中通建技术2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 465,
      "amountText": "465 万元",
      "section": "B015",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C016",
      "no": "JS-DW-2026-016",
      "unit": "U016",
      "title": "杭州纵横通信2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 760,
      "amountText": "760 万元",
      "section": "B016",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C017",
      "no": "JS-DW-2026-017",
      "unit": "U017",
      "title": "武汉力豪通信科技2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 286,
      "amountText": "286 万元",
      "section": "B017",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C018",
      "no": "JS-DW-2026-018",
      "unit": "U018",
      "title": "中邮科通信技术2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 638,
      "amountText": "638 万元",
      "section": "B018",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C019",
      "no": "JS-DW-2026-019",
      "unit": "U019",
      "title": "电联工程技术2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 286,
      "amountText": "286 万元",
      "section": "B019",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C020",
      "no": "JS-DW-2026-020",
      "unit": "U020",
      "title": "河北奥源金属结构2026年度代维合同",
      "start": "2026-01-01",
      "end": "2026-12-31",
      "amount": 980,
      "amountText": "980 万元",
      "section": "B020",
      "file": "合同扫描件（示例）.pdf",
      "status": "履约中"
    },
    {
      "id": "C021",
      "no": "JS-DW-2026-021",
      "unit": "U021",
      "title": "浙江德宝通讯科技2026年度代维合同",
      "start": "2025-07-01",
      "end": "2026-06-30",
      "amount": 286,
      "amountText": "286 万元",
      "section": "B021",
      "file": "合同扫描件（示例）.pdf",
      "status": "待审核"
    }
  ],
  "sections": [
    {
      "id": "B001",
      "name": "跨区综合／铁塔标段",
      "unit": "U001",
      "contract": "C001",
      "project": "integrated",
      "types": [
        "integrated",
        "tower"
      ],
      "cities": [
        "320100",
        "320200",
        "320500",
        "320900",
        "321300"
      ],
      "districts": {
        "320100": [
          "江宁区",
          "溧水区",
          "高淳区"
        ],
        "320200": [
          "北塘区",
          "南长区",
          "崇安区",
          "新吴区",
          "锡山区"
        ],
        "320500": [
          "吴中区",
          "吴江区",
          "园区",
          "太仓市",
          "昆山市"
        ],
        "320900": [
          "亭湖区",
          "建湖县",
          "盐都区"
        ],
        "321300": [
          "宿豫区",
          "沭阳县"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B002",
      "name": "跨区多类标段",
      "unit": "U002",
      "contract": "C002",
      "project": "integrated",
      "types": [
        "integrated",
        "tower",
        "rectify"
      ],
      "cities": [
        "320200",
        "320400",
        "320500",
        "321000",
        "321100",
        "321200"
      ],
      "districts": {
        "320200": [
          "北塘区",
          "南长区",
          "宜兴市",
          "崇安区",
          "新吴区",
          "滨湖区",
          "锡山区"
        ],
        "320400": [
          "天宁区",
          "武进区",
          "钟楼区"
        ],
        "320500": [
          "园区",
          "姑苏区",
          "相城区",
          "虎丘区"
        ],
        "321000": [
          "广陵区",
          "江都区",
          "高邮市"
        ],
        "321100": [
          "丹阳市",
          "句容市"
        ],
        "321200": [
          "高港区",
          "海陵区",
          "姜堰区",
          "靖江市",
          "泰兴市"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B003",
      "name": "跨区综合／铁塔标段",
      "unit": "U003",
      "contract": "C003",
      "project": "integrated",
      "types": [
        "integrated",
        "tower"
      ],
      "cities": [
        "320300",
        "320500",
        "320600",
        "320700"
      ],
      "districts": {
        "320300": [
          "丰县",
          "沛县",
          "贾汪区",
          "铜山区",
          "鼓楼区1"
        ],
        "320500": [
          "吴中区",
          "吴江区",
          "姑苏区",
          "虎丘区"
        ],
        "320600": [
          "启东市",
          "如皋市",
          "崇川区",
          "海安县",
          "港闸区"
        ],
        "320700": [
          "东海县",
          "赣榆区",
          "连云区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B004",
      "name": "跨区多类标段",
      "unit": "U004",
      "contract": "C004",
      "project": "integrated",
      "types": [
        "integrated",
        "tower",
        "rectify",
        "dismantle"
      ],
      "cities": [
        "320100",
        "320200",
        "320300",
        "320400",
        "320500",
        "320700",
        "320800",
        "321000",
        "321100",
        "321300"
      ],
      "districts": {
        "320100": [
          "栖霞区",
          "溧水区",
          "高淳区",
          "鼓楼区"
        ],
        "320200": [
          "惠山区",
          "江阴市"
        ],
        "320300": [
          "丰县",
          "鼓楼区1",
          "贾汪区",
          "沛县",
          "邳州市"
        ],
        "320400": [
          "新北区",
          "溧阳市",
          "金坛区"
        ],
        "320500": [
          "常熟市",
          "张家港市",
          "相城区"
        ],
        "320700": [
          "东海县",
          "赣榆区",
          "连云区",
          "灌南县",
          "灌云县"
        ],
        "320800": [
          "洪泽县",
          "淮安区",
          "淮阴区",
          "金湖县",
          "涟水县"
        ],
        "321000": [
          "宝应县",
          "高邮市",
          "广陵区",
          "邗江区",
          "江都区"
        ],
        "321100": [
          "丹阳市",
          "句容市"
        ],
        "321300": [
          "沭阳县",
          "泗洪县",
          "泗阳县",
          "宿城区",
          "宿豫区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B005",
      "name": "跨区多类标段",
      "unit": "U005",
      "contract": "C005",
      "project": "integrated",
      "types": [
        "integrated",
        "tower",
        "rectify"
      ],
      "cities": [
        "320100",
        "320500",
        "320600",
        "320900",
        "321100",
        "321200"
      ],
      "districts": {
        "320100": [
          "六合区",
          "建邺区",
          "浦口区",
          "雨花台区"
        ],
        "320500": [
          "常熟市",
          "姑苏区",
          "虎丘区",
          "昆山市",
          "太仓市"
        ],
        "320600": [
          "如东县",
          "如皋市",
          "崇川区",
          "海安县",
          "港闸区"
        ],
        "320900": [
          "响水县",
          "射阳县",
          "建湖县",
          "滨海县",
          "阜宁县"
        ],
        "321100": [
          "丹徒区",
          "京口区",
          "扬中市",
          "润州区",
          "镇江新区"
        ],
        "321200": [
          "兴化市",
          "姜堰区",
          "泰兴市",
          "海陵区",
          "靖江市",
          "高港区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B006",
      "name": "跨区综合／铁塔标段",
      "unit": "U006",
      "contract": "C006",
      "project": "integrated",
      "types": [
        "integrated",
        "tower"
      ],
      "cities": [
        "320200",
        "320600",
        "320800",
        "321200"
      ],
      "districts": {
        "320200": [
          "宜兴市"
        ],
        "320600": [
          "如东县",
          "开发区",
          "海门市",
          "通州区"
        ],
        "320800": [
          "洪泽县",
          "淮安区",
          "盱眙县",
          "金湖县"
        ],
        "321200": [
          "姜堰区",
          "海陵区",
          "高港区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B007",
      "name": "跨区综合代维标段",
      "unit": "U007",
      "contract": "C007",
      "project": "integrated",
      "types": [
        "integrated"
      ],
      "cities": [
        "320300",
        "320400",
        "320800",
        "321100",
        "321200"
      ],
      "districts": {
        "320300": [
          "泉山区",
          "睢宁县",
          "铜山区"
        ],
        "320400": [
          "新北区",
          "溧阳市",
          "金坛区"
        ],
        "320800": [
          "涟水县",
          "淮阴区",
          "清河区",
          "清浦区"
        ],
        "321100": [
          "丹徒区",
          "京口区",
          "扬中市",
          "润州区",
          "镇江新区"
        ],
        "321200": [
          "兴化市",
          "泰兴市",
          "靖江市"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B008",
      "name": "跨区综合代维标段",
      "unit": "U008",
      "contract": "C008",
      "project": "integrated",
      "types": [
        "integrated"
      ],
      "cities": [
        "320100",
        "320200",
        "320900"
      ],
      "districts": {
        "320100": [
          "六合区",
          "浦口区"
        ],
        "320200": [
          "惠山区",
          "滨湖区"
        ],
        "320900": [
          "东台市",
          "大丰区",
          "射阳县"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B009",
      "name": "苏南综合代维标段",
      "unit": "U009",
      "contract": "C009",
      "project": "integrated",
      "types": [
        "integrated"
      ],
      "cities": [
        "320100"
      ],
      "districts": {
        "320100": [
          "建邺区",
          "栖霞区",
          "玄武区",
          "秦淮区",
          "雨花台区",
          "鼓楼区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B010",
      "name": "跨区综合代维标段",
      "unit": "U010",
      "contract": "C010",
      "project": "integrated",
      "types": [
        "integrated"
      ],
      "cities": [
        "320200",
        "320400",
        "320700"
      ],
      "districts": {
        "320200": [
          "江阴市"
        ],
        "320400": [
          "天宁区",
          "武进区",
          "钟楼区"
        ],
        "320700": [
          "海州区",
          "灌云县",
          "灌南县"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B011",
      "name": "跨区综合代维标段",
      "unit": "U011",
      "contract": "C011",
      "project": "integrated",
      "types": [
        "integrated"
      ],
      "cities": [
        "320500",
        "320800",
        "321300"
      ],
      "districts": {
        "320500": [
          "太仓市",
          "昆山市"
        ],
        "320800": [
          "洪泽县",
          "淮安区",
          "盱眙县",
          "金湖县"
        ],
        "321300": [
          "宿城区",
          "泗洪县",
          "泗阳县"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B012",
      "name": "苏北综合代维标段",
      "unit": "U012",
      "contract": "C012",
      "project": "integrated",
      "types": [
        "integrated"
      ],
      "cities": [
        "320300"
      ],
      "districts": {
        "320300": [
          "丰县",
          "沛县",
          "贾汪区",
          "鼓楼区1"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B013",
      "name": "苏北综合代维标段",
      "unit": "U013",
      "contract": "C013",
      "project": "integrated",
      "types": [
        "integrated"
      ],
      "cities": [
        "320900"
      ],
      "districts": {
        "320900": [
          "响水县",
          "滨海县",
          "阜宁县"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B014",
      "name": "苏中综合代维标段",
      "unit": "U014",
      "contract": "C014",
      "project": "integrated",
      "types": [
        "integrated"
      ],
      "cities": [
        "321000"
      ],
      "districts": {
        "321000": [
          "仪征市",
          "宝应县",
          "邗江区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B015",
      "name": "苏北综合代维标段",
      "unit": "U015",
      "contract": "C015",
      "project": "integrated",
      "types": [
        "integrated"
      ],
      "cities": [
        "320300"
      ],
      "districts": {
        "320300": [
          "云龙区",
          "新沂市",
          "邳州市"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B016",
      "name": "苏北铁塔代维标段",
      "unit": "U016",
      "contract": "C016",
      "project": "tower",
      "types": [
        "tower"
      ],
      "cities": [
        "320800"
      ],
      "districts": {
        "320800": [
          "涟水县",
          "淮阴区",
          "清河区",
          "清浦区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B017",
      "name": "苏北铁塔代维标段",
      "unit": "U017",
      "contract": "C017",
      "project": "tower",
      "types": [
        "tower"
      ],
      "cities": [
        "320700"
      ],
      "districts": {
        "320700": [
          "东海县",
          "赣榆区",
          "连云区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B018",
      "name": "跨区铁塔代维标段",
      "unit": "U018",
      "contract": "C018",
      "project": "tower",
      "types": [
        "tower"
      ],
      "cities": [
        "320600",
        "320700",
        "320900",
        "321000"
      ],
      "districts": {
        "320600": [
          "启东市",
          "开发区",
          "海门市",
          "通州区"
        ],
        "320700": [
          "海州区",
          "灌云县",
          "灌南县"
        ],
        "320900": [
          "东台市",
          "亭湖区",
          "大丰区",
          "盐都区"
        ],
        "321000": [
          "仪征市",
          "宝应县",
          "邗江区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B019",
      "name": "跨区铁塔代维标段",
      "unit": "U019",
      "contract": "C019",
      "project": "tower",
      "types": [
        "tower"
      ],
      "cities": [
        "320100",
        "320300",
        "321300"
      ],
      "districts": {
        "320100": [
          "江宁区",
          "玄武区",
          "秦淮区"
        ],
        "320300": [
          "云龙区",
          "新沂市",
          "泉山区",
          "睢宁县",
          "邳州市"
        ],
        "321300": [
          "宿城区",
          "泗洪县",
          "泗阳县"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B020",
      "name": "苏北铁塔整治标段",
      "unit": "U020",
      "contract": "C020",
      "project": "rectify",
      "types": [
        "rectify"
      ],
      "cities": [
        "320300",
        "320700",
        "320800",
        "321300"
      ],
      "districts": {
        "320300": [
          "丰县",
          "鼓楼区1",
          "贾汪区",
          "沛县",
          "邳州市"
        ],
        "320700": [
          "东海县",
          "赣榆区",
          "连云区",
          "灌南县",
          "灌云县"
        ],
        "320800": [
          "洪泽县",
          "淮安区",
          "淮阴区",
          "金湖县",
          "涟水县"
        ],
        "321300": [
          "沭阳县",
          "泗洪县",
          "泗阳县",
          "宿城区",
          "宿豫区"
        ]
      },
      "status": "在服"
    },
    {
      "id": "B021",
      "name": "跨区拆塔标段",
      "unit": "U021",
      "contract": "C021",
      "project": "dismantle",
      "types": [
        "dismantle"
      ],
      "cities": [
        "320100",
        "320200",
        "320400",
        "320500",
        "320600",
        "321100"
      ],
      "districts": {
        "320100": [
          "高淳区",
          "鼓楼区",
          "建邺区",
          "江宁区",
          "溧水区"
        ],
        "320200": [
          "北塘区",
          "滨湖区",
          "崇安区",
          "惠山区",
          "江阴市"
        ],
        "320400": [
          "金坛区",
          "溧阳市",
          "天宁区",
          "武进区",
          "新北区"
        ],
        "320500": [
          "常熟市",
          "姑苏区",
          "虎丘区",
          "昆山市",
          "太仓市"
        ],
        "320600": [
          "崇川区",
          "港闸区",
          "海安县",
          "海门市",
          "开发区"
        ],
        "321100": [
          "丹徒区",
          "丹阳市",
          "京口区",
          "句容市",
          "润州区"
        ]
      },
      "status": "待审"
    }
  ],
  "shares": [
    {
      "city": "320100",
      "unit": "U001",
      "value": 130
    },
    {
      "city": "320100",
      "unit": "U004",
      "value": 60
    },
    {
      "city": "320100",
      "unit": "U005",
      "value": 80
    },
    {
      "city": "320100",
      "unit": "U008",
      "value": 270
    },
    {
      "city": "320100",
      "unit": "U009",
      "value": 930
    },
    {
      "city": "320100",
      "unit": "U019",
      "value": 110
    },
    {
      "city": "320100",
      "unit": "U021",
      "value": 50
    },
    {
      "city": "320200",
      "unit": "U001",
      "value": 160
    },
    {
      "city": "320200",
      "unit": "U002",
      "value": 150
    },
    {
      "city": "320200",
      "unit": "U004",
      "value": 60
    },
    {
      "city": "320200",
      "unit": "U006",
      "value": 130
    },
    {
      "city": "320200",
      "unit": "U008",
      "value": 280
    },
    {
      "city": "320200",
      "unit": "U010",
      "value": 150
    },
    {
      "city": "320200",
      "unit": "U021",
      "value": 40
    },
    {
      "city": "320300",
      "unit": "U003",
      "value": 170
    },
    {
      "city": "320300",
      "unit": "U004",
      "value": 50
    },
    {
      "city": "320300",
      "unit": "U007",
      "value": 60
    },
    {
      "city": "320300",
      "unit": "U012",
      "value": 870
    },
    {
      "city": "320300",
      "unit": "U015",
      "value": 530
    },
    {
      "city": "320300",
      "unit": "U019",
      "value": 100
    },
    {
      "city": "320300",
      "unit": "U020",
      "value": 230
    },
    {
      "city": "320400",
      "unit": "U002",
      "value": 150
    },
    {
      "city": "320400",
      "unit": "U004",
      "value": 60
    },
    {
      "city": "320400",
      "unit": "U007",
      "value": 70
    },
    {
      "city": "320400",
      "unit": "U010",
      "value": 160
    },
    {
      "city": "320400",
      "unit": "U021",
      "value": 40
    },
    {
      "city": "320500",
      "unit": "U001",
      "value": 160
    },
    {
      "city": "320500",
      "unit": "U002",
      "value": 150
    },
    {
      "city": "320500",
      "unit": "U003",
      "value": 190
    },
    {
      "city": "320500",
      "unit": "U004",
      "value": 60
    },
    {
      "city": "320500",
      "unit": "U005",
      "value": 80
    },
    {
      "city": "320500",
      "unit": "U011",
      "value": 100
    },
    {
      "city": "320500",
      "unit": "U021",
      "value": 40
    },
    {
      "city": "320600",
      "unit": "U003",
      "value": 170
    },
    {
      "city": "320600",
      "unit": "U005",
      "value": 80
    },
    {
      "city": "320600",
      "unit": "U006",
      "value": 100
    },
    {
      "city": "320600",
      "unit": "U018",
      "value": 120
    },
    {
      "city": "320600",
      "unit": "U021",
      "value": 50
    },
    {
      "city": "320700",
      "unit": "U003",
      "value": 120
    },
    {
      "city": "320700",
      "unit": "U004",
      "value": 60
    },
    {
      "city": "320700",
      "unit": "U010",
      "value": 180
    },
    {
      "city": "320700",
      "unit": "U017",
      "value": 270
    },
    {
      "city": "320700",
      "unit": "U018",
      "value": 130
    },
    {
      "city": "320700",
      "unit": "U020",
      "value": 290
    },
    {
      "city": "320800",
      "unit": "U004",
      "value": 50
    },
    {
      "city": "320800",
      "unit": "U006",
      "value": 100
    },
    {
      "city": "320800",
      "unit": "U007",
      "value": 80
    },
    {
      "city": "320800",
      "unit": "U011",
      "value": 130
    },
    {
      "city": "320800",
      "unit": "U016",
      "value": 740
    },
    {
      "city": "320800",
      "unit": "U020",
      "value": 220
    },
    {
      "city": "320900",
      "unit": "U001",
      "value": 190
    },
    {
      "city": "320900",
      "unit": "U005",
      "value": 80
    },
    {
      "city": "320900",
      "unit": "U008",
      "value": 250
    },
    {
      "city": "320900",
      "unit": "U013",
      "value": 500
    },
    {
      "city": "320900",
      "unit": "U018",
      "value": 180
    },
    {
      "city": "321000",
      "unit": "U002",
      "value": 150
    },
    {
      "city": "321000",
      "unit": "U004",
      "value": 60
    },
    {
      "city": "321000",
      "unit": "U014",
      "value": 290
    },
    {
      "city": "321000",
      "unit": "U018",
      "value": 150
    },
    {
      "city": "321100",
      "unit": "U002",
      "value": 170
    },
    {
      "city": "321100",
      "unit": "U004",
      "value": 40
    },
    {
      "city": "321100",
      "unit": "U005",
      "value": 90
    },
    {
      "city": "321100",
      "unit": "U007",
      "value": 80
    },
    {
      "city": "321100",
      "unit": "U021",
      "value": 50
    },
    {
      "city": "321200",
      "unit": "U002",
      "value": 200
    },
    {
      "city": "321200",
      "unit": "U005",
      "value": 80
    },
    {
      "city": "321200",
      "unit": "U006",
      "value": 100
    },
    {
      "city": "321200",
      "unit": "U007",
      "value": 50
    },
    {
      "city": "321300",
      "unit": "U001",
      "value": 130
    },
    {
      "city": "321300",
      "unit": "U004",
      "value": 60
    },
    {
      "city": "321300",
      "unit": "U011",
      "value": 120
    },
    {
      "city": "321300",
      "unit": "U019",
      "value": 90
    },
    {
      "city": "321300",
      "unit": "U020",
      "value": 200
    }
  ],
  "timeline": {
    "yearLabel": "2027",
    "source": "27年.xmind",
    "note": "具体执行日期、责任人与完成情况待接入",
    "quarters": [
      {
        "key": "Q1",
        "months": "1–3月",
        "tasks": [
          "蓄电池重点站址放电",
          "防雷检测"
        ]
      },
      {
        "key": "Q2",
        "months": "4–6月",
        "tasks": [
          "空调清洗",
          "防汛双盲演练"
        ]
      },
      {
        "key": "Q3",
        "months": "7–9月",
        "tasks": [
          "汛期应急"
        ]
      },
      {
        "key": "Q4",
        "months": "10–12月",
        "tasks": [
          "冬季防火"
        ]
      }
    ],
    "holidays": [
      {
        "key": "spring",
        "name": "春节",
        "months": [
          12,
          1,
          2
        ],
        "detail": "寒假、春节：厂区放假停电提前向运营商报备"
      },
      {
        "key": "lianghui",
        "name": "两会",
        "months": [
          3
        ],
        "detail": "两会期间保障"
      },
      {
        "key": "qingming",
        "name": "清明",
        "months": [
          4
        ],
        "detail": "清明：注意防火"
      },
      {
        "key": "mayday",
        "name": "五一",
        "months": [
          5
        ],
        "detail": "五一假期保障"
      },
      {
        "key": "summer",
        "name": "暑期防汛",
        "months": [
          6,
          7,
          8
        ],
        "detail": "暑假：防汛"
      },
      {
        "key": "national",
        "name": "十一",
        "months": [
          9,
          10
        ],
        "detail": "十一假期保障"
      }
    ]
  },
  "inspection": {
    "source": "任务维度详情-导出.xls（2026 年 11 月全量巡检任务）/ 27年.xmind / JYC待办.xlsx · 隐患整治、工作进展（11月）",
    "note": "巡检计划与执行采用 2026 年 11 月全量巡检任务聚合；巡检项逐项结果、隐患明细、放电记录待接入",
    "summary": {
      "planCount": 52409,
      "completed": 52404,
      "completionRate": 0.9999,
      "siteCount": 44880,
      "inspectorCount": 729,
      "signCount": 52136,
      "signMissing": 273,
      "signRate": 0.9948,
      "returnCount": 604,
      "returnRate": 0.0115,
      "coverageTarget": 100,
      "timelinessTarget": 95,
      "over90Open": null,
      "majorOver45": null
    },
    "periodNote": "2026 年 11 月巡检任务，12 月 7 日导出",
    "plans": [
      {
        "name": "抱杆",
        "tasks": 19268,
        "sites": 19248,
        "completion": 0.9999
      },
      {
        "name": "铁塔",
        "tasks": 14116,
        "sites": 14114,
        "completion": 0.9999
      },
      {
        "name": "机房及配套",
        "tasks": 8076,
        "sites": 7179,
        "completion": 0.9999
      },
      {
        "name": "机柜及配套",
        "tasks": 5917,
        "sites": 5903,
        "completion": 0.9999
      },
      {
        "name": "RRU拉远",
        "tasks": 2980,
        "sites": 2907,
        "completion": 0.9999
      },
      {
        "name": "室内分布",
        "tasks": 799,
        "sites": 798,
        "completion": 0.9999
      },
      {
        "name": "外市电",
        "tasks": 670,
        "sites": 670,
        "completion": 0.9999
      },
      {
        "name": "专项资产盘点",
        "tasks": 583,
        "sites": 152,
        "completion": 0.9999
      }
    ],
    "cityDist": [
      ["苏州", 8159],
      ["无锡", 5436],
      ["南京", 5427],
      ["徐州", 5109],
      ["南通", 4277],
      ["常州", 3927],
      ["盐城", 3372],
      ["扬州", 3095],
      ["淮安", 2964],
      ["泰州", 2838],
      ["镇江", 2753],
      ["宿迁", 2636],
      ["连云港", 2416]
    ],
    "itemGroups": [
      {
        "key": "package",
        "name": "包封拆除",
        "items": [
          "包封拆除",
          "包封完整性"
        ]
      },
      {
        "key": "rust",
        "name": "全塔除锈防腐（40%及以上）",
        "items": [
          "全塔除锈",
          "防腐",
          "40%及以上"
        ]
      },
      {
        "key": "lower",
        "name": "铁塔降高",
        "items": [
          "降高"
        ]
      },
      {
        "key": "other",
        "name": "其他",
        "items": [
          "安全门",
          "安全绳",
          "拉线整体更换"
        ]
      }
    ],
    "discharge": {
      "frequency": "一年 2 次",
      "steps": [
        {
          "name": "第一次放电",
          "status": null
        },
        {
          "name": "第二次维改",
          "status": null
        }
      ],
      "evidence": [
        "开门记录",
        "现场照片",
        "停电告警",
        "续航时长"
      ],
      "threshold": "不足 2 小时转维改",
      "rectifyProgress": null
    },
    "specialSites": [
      {
        "key": "retired",
        "name": "退租站址",
        "rule": "一年一次",
        "status": null
      },
      {
        "key": "notHanded",
        "name": "未交维站址",
        "rule": "一年一次",
        "status": null
      },
      {
        "key": "zero",
        "name": "零异站址",
        "rule": "一年一次",
        "status": null
      }
    ],
    "hazards": {
      "found": null,
      "closed": null,
      "open": null,
      "items": [
        {
          "id": "HZ-BATTERY",
          "category": "蓄电池",
          "found": null,
          "closed": null,
          "open": null
        },
        {
          "id": "HZ-AIRCON",
          "category": "空调",
          "found": null,
          "closed": null,
          "open": null
        },
        {
          "id": "HZ-SWITCH",
          "category": "开关电源",
          "found": null,
          "closed": null,
          "open": null
        },
        {
          "id": "HZ-ACCESS",
          "category": "门禁",
          "found": null,
          "closed": null,
          "open": null
        },
        {
          "id": "HZ-TOWER-BASE",
          "category": "铁塔塔基",
          "found": null,
          "closed": null,
          "open": null
        },
        {
          "id": "HZ-BOLT",
          "category": "塔身螺栓",
          "found": null,
          "closed": null,
          "open": null
        }
      ]
    },
    "focus": {
      "monthSites": [],
      "lowHazardRegions": [],
      "reviewItems": [
        "二次浇筑",
        "包封",
        "防腐",
        "高空私挂",
        "低洼",
        "水土流失"
      ]
    },
    "hazardFlow": [
      {
        "stage": "表内立项",
        "steps": [
          "收集需求",
          "采购上会",
          "合同执行"
        ]
      },
      {
        "stage": "评价闭环",
        "steps": [
          "隐患录入",
          "整改",
          "结果验收"
        ],
        "note": "重大隐患 45 天清零；超 90 天未闭环纳入及时率"
      }
    ],
    "progressNotes": [
      "老旧铁塔：摸排发现 3.5 万座（存量，非已完成整治）；拉线塔排查整治 3464 站，完成比例 100%。",
      "塔脚螺栓专项整治 4416 个，已完成 4354 个，完成比例 98.60%。",
      "全省计划铁塔专项检测 1980 个站址，已安排地市检测，按月汇报完成情况。",
      "“塔安全”随手拍已纳入隐患整治周通报调度。"
    ],
    "contractExecution": {
      "source": "JYC待办.xlsx · 隐患整治（A23:K41）",
      "currency": "元",
      "units": [
        {
          "no": "CTC-JSJS-2025-000496",
          "unit": "和勤通信技术有限公司",
          "amount": 6338545.81,
          "executed": 1856996.84,
          "rate": 0.293,
          "cities": [
            {
              "name": "苏州",
              "executed": 491443.3,
              "package": 46028.52,
              "rust": 77646.6,
              "lower": 11153.2,
              "other": 356614.98,
              "rate": 0.0775
            },
            {
              "name": "无锡",
              "executed": 428471.54,
              "package": 52804.4,
              "rust": 290268.14,
              "lower": 0,
              "other": 85399,
              "rate": 0.0676
            },
            {
              "name": "南通",
              "executed": 937082,
              "package": 28700.56,
              "rust": 807608.8,
              "lower": 812.28,
              "other": 99958.25,
              "rate": 0.1478
            }
          ],
          "items": {
            "package": 127533.48,
            "rust": 1175523.54,
            "lower": 11965.48,
            "other": 541972.23
          }
        },
        {
          "no": "CTC-JSJS-2025-000494",
          "unit": "广东长实通信科技有限公司",
          "amount": 4001484.87,
          "executed": 2719263.3,
          "rate": 0.6796,
          "cities": [
            {
              "name": "南京",
              "executed": 556938.7,
              "package": 130951.93,
              "rust": null,
              "lower": 14214.76,
              "other": 411772.01,
              "rate": 0.1392
            },
            {
              "name": "镇江",
              "executed": 342552.44,
              "package": 46899.32,
              "rust": null,
              "lower": null,
              "other": 295653.12,
              "rate": 0.0856
            },
            {
              "name": "常州",
              "executed": 1819772.16,
              "package": 1322175.28,
              "rust": null,
              "lower": null,
              "other": 497596.88,
              "rate": 0.4548
            }
          ],
          "items": {
            "package": 1500026.53,
            "rust": null,
            "lower": 14214.76,
            "other": 1205022.01
          }
        },
        {
          "no": "CTC-JSJS-2025-000492",
          "unit": "润建股份有限公司",
          "amount": 3876651.4,
          "executed": 1863232.3,
          "rate": 0.4806,
          "cities": [
            {
              "name": "扬州",
              "executed": 553436.76,
              "package": 262367.32,
              "rust": 239362.95,
              "lower": null,
              "other": 51706.49,
              "rate": 0.1428
            },
            {
              "name": "泰州",
              "executed": 1112746.88,
              "package": 530022.69,
              "rust": 256789.84,
              "lower": null,
              "other": 325934.35,
              "rate": 0.287
            },
            {
              "name": "淮安",
              "executed": 197048.66,
              "package": 136422.68,
              "rust": null,
              "lower": 36280.66,
              "other": 24345.32,
              "rate": 0.0508
            }
          ],
          "items": {
            "package": 928812.69,
            "rust": 496152.79,
            "lower": 36280.66,
            "other": 401986.16
          }
        },
        {
          "no": "CTC-JSJS-2025-000499",
          "unit": "河北奥源金属结构有限公司",
          "amount": 3045158.3,
          "executed": 3670736.83,
          "rate": 1.2054,
          "cities": [
            {
              "name": "徐州",
              "executed": 1405711.35,
              "package": 528128.9,
              "rust": 18075.15,
              "lower": 4111.06,
              "other": 855396.24,
              "rate": 0.4616
            },
            {
              "name": "宿迁",
              "executed": 1282927.28,
              "package": 226128.72,
              "rust": 24284.63,
              "lower": 6640.49,
              "other": 1025873.44,
              "rate": 0.4213
            },
            {
              "name": "连云港",
              "executed": 461375.96,
              "package": 440193.26,
              "rust": 21182.7,
              "lower": null,
              "other": null,
              "rate": 0.1515
            },
            {
              "name": "盐城",
              "executed": 520722.24,
              "package": 50389.21,
              "rust": 28036.96,
              "lower": 2616.17,
              "other": 439679.9,
              "rate": 0.171
            }
          ],
          "items": {
            "package": 1244840.09,
            "rust": 91579.44,
            "lower": 13367.72,
            "other": 2320949.58
          }
        }
      ],
      "total": {
        "amount": 17261840.38,
        "executed": 10110229.27,
        "rate": 0.5857,
        "items": {
          "package": 3801212.79,
          "rust": 1763255.77,
          "lower": 75828.62,
          "other": 4469929.98
        }
      },
      "notes": [
        "包封拆除 ≠ 拆塔。",
        "合同执行比例 ≠ 隐患排查覆盖率 / 整治完成率。"
      ],
      "dataNote": "和勤南通源表分项合计 937,079.89 元，执行金额 937,082.00 元，相差 2.11 元；按源表原值展示，未做调整。"
    }
  },
  "outage": {
    "source": "27年.xmind",
    "note": "退服执行数据与工单待接入；records[].hazardId 引用 inspection.hazards.items[].id",
    "summary": {
      "count": null,
      "duration": null,
      "orders": null
    },
    "goal": {
      "scope": [
        "运营商",
        "两翼客户"
      ],
      "achieved": null,
      "gap": null
    },
    "byCity": {},
    "byUnit": {},
    "causes": [
      {
        "key": "support",
        "name": "配套",
        "count": null,
        "children": [
          {
            "key": "power",
            "name": "电力",
            "count": null
          },
          {
            "key": "battery",
            "name": "蓄电池",
            "count": null
          },
          {
            "key": "aircon",
            "name": "空调",
            "count": null
          },
          {
            "key": "switch",
            "name": "开关电源",
            "count": null
          }
        ]
      },
      {
        "key": "property",
        "name": "物业",
        "count": null,
        "children": []
      },
      {
        "key": "emergency",
        "name": "应急",
        "count": null,
        "children": []
      }
    ],
    "emergency": {
      "generations": null,
      "longGenerations": null,
      "responseMinutes": null,
      "people": null,
      "vehicles": 863,
      "generators": 1865
    },
    "records": []
  },
  "check": {
    "source": "27年.xmind / JYC待办.xlsx · 工作进展（11月）",
    "note": "检查记录与整改明细待接入；检查要点与11月进展来自原表",
    "summary": {
      "records": null,
      "issues": null
    },
    "types": [
      {
        "key": "direct",
        "name": "四不两直"
      },
      {
        "key": "flight",
        "name": "飞行检查"
      },
      {
        "key": "mutual",
        "name": "互查"
      }
    ],
    "records": [],
    "rectify": {
      "notStarted": null,
      "inProgress": null,
      "closed": null,
      "overdue": null,
      "items": []
    },
    "focusItems": [
      {
        "name": "隐患整治",
        "items": [
          "重大隐患 45 天内闭环",
          "超 90 天隐患闭环及时率",
          "老旧铁塔排查整治",
          "隐患整治周通报"
        ]
      },
      {
        "name": "作业现场",
        "items": [
          "高危作业分级审批",
          "高危作业全量视频连线",
          "双打卡检查：运维 ≥2%、PMS ≥3%"
        ]
      },
      {
        "name": "交维验收",
        "items": [
          "一体 / 两翼交维规范",
          "交维问题台账",
          "四不两直"
        ]
      },
      {
        "name": "工程质量",
        "items": [
          "拆塔拆站",
          "铁塔整治",
          "外电整治",
          "有限空间"
        ]
      }
    ],
    "progressNotes": [
      "上半年总部质监部检查 94 个项目，发现 3 个项目存在问题，已全部整改。",
      "9 月以来线上检查发现问题 5 个，建立靶向清单 5 个；倒查 5 个（已完成 5 个），其中管理履职 4 个、现场校验 1 个。"
    ]
  },
  "special": {
    "source": "27年.xmind",
    "note": "专项计划、进度、完成率、责任单位与合同费用待接入",
    "items": [
      {
        "key": "lightning",
        "name": "防雷检测",
        "plan": null,
        "progress": null,
        "completionRate": null,
        "owner": null,
        "contractId": null,
        "contractCost": null
      },
      {
        "key": "tower-test",
        "name": "铁塔检测",
        "plan": null,
        "progress": null,
        "completionRate": null,
        "owner": null,
        "contractId": null,
        "contractCost": null
      },
      {
        "key": "ac-clean",
        "name": "空调清洗",
        "plan": null,
        "progress": null,
        "completionRate": null,
        "owner": null,
        "contractId": null,
        "contractCost": null
      },
      {
        "key": "modify",
        "name": "维改",
        "plan": null,
        "progress": null,
        "completionRate": null,
        "owner": null,
        "contractId": null,
        "contractCost": null
      },
      {
        "key": "co-maintain",
        "name": "共维业务",
        "plan": null,
        "progress": null,
        "completionRate": null,
        "owner": null,
        "contractId": null,
        "contractCost": null
      }
    ]
  },
  "emergency": {
    "source": "27年.xmind",
    "note": "发电、上站时效、人车油机复用 outage.emergency；演练记录待接入",
    "drillTypes": [
      {
        "key": "flood",
        "name": "防汛演练"
      },
      {
        "key": "blind",
        "name": "双盲演练"
      }
    ],
    "drills": []
  },
  "handover": {
    "source": "27年.xmind / JYC待办.xlsx · 工作进展（11月）",
    "note": "交维表、例外与被动验收明细待接入；2026年交维验收进展来自工作进展表",
    "summary": {
      "sites": null,
      "openIssues": null,
      "blocked": null,
      "exceptions": null
    },
    "records": [],
    "exceptions": [],
    "feedback": [],
    "progressNotes": [
      "一体：2026年以来审核累计排查各类问题 605 项，现已全量完成整改。",
      "两翼：2026年智联设备新入网 4651 个，发现 181 个问题，整改完成率 100%；能源设备不符合交维规范 7632 个，整改完成率 100%。"
    ]
  },
  "sites": {
    "source": "27年.xmind",
    "note": "站址台账、物业关系、配套信息、最后一公里待接入",
    "items": []
  },
  "resources": {
    "source": "27年.xmind / JYC待办.xlsx · 代维、分地市、分区域、工作进展（11月） / OA信息文件 · 油机配置管理-导出.xls、代维车辆配置管理-导出.xls",
    "note": "单位与区县配置来自分区域表；持证目标来自评价细则与工作进展；油机与车辆来自 OA 导出，备品备件、仓库与组织人数待接入",
    "org": {
      "towerSide": [
        {
          "role": "省公司管理",
          "scope": null,
          "owner": null
        },
        {
          "role": "地市管理员",
          "scope": null,
          "owner": null
        },
        {
          "role": "区域建维经理",
          "scope": null,
          "owner": null
        }
      ],
      "partnerSide": [
        {
          "role": "省办管理",
          "scope": null,
          "headcount": null,
          "outsourced": null
        },
        {
          "role": "地市项目经理",
          "scope": null,
          "headcount": null,
          "outsourced": null
        },
        {
          "role": "维护队伍",
          "scope": null,
          "headcount": null,
          "outsourced": null
        }
      ]
    },
    "equipment": [
      {
        "key": "generator",
        "name": "油机",
        "count": 1866,
        "unit": "台",
        "basis": "OA 导出 · 在用 1,865 台 / 报废 1 台",
        "distance": null,
        "arrival": null
      },
      {
        "key": "vehicle",
        "name": "车辆",
        "count": 863,
        "unit": "辆",
        "basis": "OA 导出 · 全部在用 · 自购 241 / 租赁 622",
        "distance": null,
        "arrival": null
      },
      {
        "key": "spare",
        "name": "备品备件",
        "count": null,
        "unit": "套",
        "basis": "按站点 1.5%",
        "distance": null,
        "arrival": null
      },
      {
        "key": "warehouse",
        "name": "仓库 / 办事处",
        "count": null,
        "unit": "个",
        "basis": null,
        "distance": null,
        "arrival": null
      }
    ],
    "contacts": {
      "province": [
        {
          "org": "省公司",
          "role": null,
          "name": null,
          "phone": null
        }
      ],
      "city": []
    },
    "regionAssignments": [
      {
        "cityCode": "320400",
        "city": "常州",
        "district": "金坛区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "王鲲",
        "integratedPhone": "153****8063",
        "subcontract": "是",
        "subPm": "张翔",
        "subPhone": "189****8476",
        "tower": "和勤通信技术有限公司",
        "towerPm": "韩飞",
        "towerPhone": "138****0678",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320400",
        "city": "常州",
        "district": "溧阳市",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "王鲲",
        "integratedPhone": "153****8063",
        "subcontract": "是",
        "subPm": "李振兴",
        "subPhone": "153****6002",
        "tower": "和勤通信技术有限公司",
        "towerPm": "韩飞",
        "towerPhone": "138****0678",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320400",
        "city": "常州",
        "district": "天宁区",
        "integrated": "海纳实业控股集团有限公司",
        "integratedPm": "颉艳萍",
        "integratedPhone": "180****4186",
        "subcontract": "是",
        "subPm": "展军",
        "subPhone": "139****0801",
        "tower": "润建股份有限公司",
        "towerPm": "孔存款",
        "towerPhone": "158****3572",
        "towerSubcontract": "是",
        "towerSubPm": "祖伟康",
        "towerSubPhone": "136****6759"
      },
      {
        "cityCode": "320400",
        "city": "常州",
        "district": "武进区",
        "integrated": "海纳实业控股集团有限公司",
        "integratedPm": "颉艳萍",
        "integratedPhone": "180****4186",
        "subcontract": "是",
        "subPm": "李科",
        "subPhone": "134****5110",
        "tower": "润建股份有限公司",
        "towerPm": "孔存款",
        "towerPhone": "158****3572",
        "towerSubcontract": "是",
        "towerSubPm": "祖伟康",
        "towerSubPhone": "136****6759"
      },
      {
        "cityCode": "320400",
        "city": "常州",
        "district": "新北区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "王鲲",
        "integratedPhone": "153****8063",
        "subcontract": "是",
        "subPm": "秦志强",
        "subPhone": "135****7526",
        "tower": "和勤通信技术有限公司",
        "towerPm": "韩飞",
        "towerPhone": "138****0678",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320400",
        "city": "常州",
        "district": "钟楼区",
        "integrated": "海纳实业控股集团有限公司",
        "integratedPm": "颉艳萍",
        "integratedPhone": "180****4186",
        "subcontract": "是",
        "subPm": "展军",
        "subPhone": "139****0801",
        "tower": "润建股份有限公司",
        "towerPm": "孔存款",
        "towerPhone": "158****3572",
        "towerSubcontract": "是",
        "towerSubPm": "祖伟康",
        "towerSubPhone": "136****6759"
      },
      {
        "cityCode": "320800",
        "city": "淮安",
        "district": "洪泽县",
        "integrated": "江苏十方通信股份有限公司",
        "integratedPm": "逢建广",
        "integratedPhone": "182****5678",
        "subcontract": "是",
        "subPm": "李建",
        "subPhone": "153****5718",
        "tower": "超讯通信股份有限公司",
        "towerPm": "周富贵",
        "towerPhone": "138****5550",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320800",
        "city": "淮安",
        "district": "淮安区",
        "integrated": "江苏十方通信股份有限公司",
        "integratedPm": "逢建广",
        "integratedPhone": "182****5678",
        "subcontract": "是",
        "subPm": "王千",
        "subPhone": "133****7677",
        "tower": "超讯通信股份有限公司",
        "towerPm": "周富贵",
        "towerPhone": "138****5550",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320800",
        "city": "淮安",
        "district": "淮阴区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "王臻",
        "integratedPhone": "173****0123",
        "subcontract": "是",
        "subPm": "杨恒",
        "subPhone": "151****6696",
        "tower": "杭州纵横通信股份有限公司",
        "towerPm": null,
        "towerPhone": null,
        "towerSubcontract": "是",
        "towerSubPm": "沈雷",
        "towerSubPhone": "153****7879"
      },
      {
        "cityCode": "320800",
        "city": "淮安",
        "district": "金湖县",
        "integrated": "江苏十方通信股份有限公司",
        "integratedPm": "逢建广",
        "integratedPhone": "182****5678",
        "subcontract": "是",
        "subPm": "何金龙",
        "subPhone": "152****2588",
        "tower": "超讯通信股份有限公司",
        "towerPm": "周富贵",
        "towerPhone": "138****5550",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320800",
        "city": "淮安",
        "district": "涟水县",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "王臻",
        "integratedPhone": "173****0123",
        "subcontract": "是",
        "subPm": "刘伟",
        "subPhone": "182****2802",
        "tower": "杭州纵横通信股份有限公司",
        "towerPm": null,
        "towerPhone": null,
        "towerSubcontract": "是",
        "towerSubPm": "沈雷",
        "towerSubPhone": "153****7879"
      },
      {
        "cityCode": "320800",
        "city": "淮安",
        "district": "清河区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "王臻",
        "integratedPhone": "173****0123",
        "subcontract": "是",
        "subPm": "何东海",
        "subPhone": "156****8999",
        "tower": "杭州纵横通信股份有限公司",
        "towerPm": null,
        "towerPhone": null,
        "towerSubcontract": "是",
        "towerSubPm": "沈雷",
        "towerSubPhone": "153****7879"
      },
      {
        "cityCode": "320800",
        "city": "淮安",
        "district": "清浦区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "王臻",
        "integratedPhone": "173****0123",
        "subcontract": "是",
        "subPm": "何东海",
        "subPhone": "156****8999",
        "tower": "杭州纵横通信股份有限公司",
        "towerPm": null,
        "towerPhone": null,
        "towerSubcontract": "是",
        "towerSubPm": "沈雷",
        "towerSubPhone": "153****7879"
      },
      {
        "cityCode": "320800",
        "city": "淮安",
        "district": "盱眙县",
        "integrated": "江苏十方通信股份有限公司",
        "integratedPm": "逢建广",
        "integratedPhone": "182****5678",
        "subcontract": "是",
        "subPm": "李亮",
        "subPhone": "199****1823",
        "tower": "超讯通信股份有限公司",
        "towerPm": "周富贵",
        "towerPhone": "138****5550",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320700",
        "city": "连云港",
        "district": "东海县",
        "integrated": "嘉环科技股份有限公司",
        "integratedPm": "王梓安",
        "integratedPhone": "177****0210",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "武汉力豪通信科技有限公司",
        "towerPm": "刘明",
        "towerPhone": "183****3455",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320700",
        "city": "连云港",
        "district": "赣榆区",
        "integrated": "嘉环科技股份有限公司",
        "integratedPm": "王梓安",
        "integratedPhone": "177****0210",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "武汉力豪通信科技有限公司",
        "towerPm": "刘明",
        "towerPhone": "183****3455",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320700",
        "city": "连云港",
        "district": "连云区",
        "integrated": "嘉环科技股份有限公司",
        "integratedPm": "王梓安",
        "integratedPhone": "177****0210",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "武汉力豪通信科技有限公司",
        "towerPm": "刘明",
        "towerPhone": "183****3455",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320700",
        "city": "连云港",
        "district": "灌南县",
        "integrated": "海纳实业控股集团有限公司",
        "integratedPm": "冯贵明",
        "integratedPhone": "136****7230",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "唐小华",
        "towerPhone": "139****0653",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320700",
        "city": "连云港",
        "district": "灌云县",
        "integrated": "海纳实业控股集团有限公司",
        "integratedPm": "冯贵明",
        "integratedPhone": "136****7230",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "唐小华",
        "towerPhone": "139****0653",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320700",
        "city": "连云港",
        "district": "海州区",
        "integrated": "海纳实业控股集团有限公司",
        "integratedPm": "冯贵明",
        "integratedPhone": "136****7230",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "唐小华",
        "towerPhone": "139****0653",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "高淳区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "邵光明",
        "integratedPhone": "162****6632",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "和勤通信技术有限公司",
        "towerPm": "陈樑",
        "towerPhone": "187****6000",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "鼓楼区",
        "integrated": "赛尔通信服务技术股份有限公司",
        "integratedPm": "高原",
        "integratedPhone": "180****3032",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "和勤通信技术有限公司",
        "towerPm": "陈樑",
        "towerPhone": "187****6000",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "建邺区",
        "integrated": "赛尔通信服务技术股份有限公司",
        "integratedPm": "卞寅",
        "integratedPhone": "158****9353",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "冯雄飞",
        "towerPhone": "139****3485",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "江宁区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "邵光明",
        "integratedPhone": "162****6632",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "杨瑞",
        "towerPhone": "188****9397",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "溧水区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "邵光明",
        "integratedPhone": "162****6632",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "和勤通信技术有限公司",
        "towerPm": "陈樑",
        "towerPhone": "187****6000",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "六合区",
        "integrated": "中国通信建设第四工程局有限公司",
        "integratedPm": "卞寅",
        "integratedPhone": "158****9353",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "冯雄飞",
        "towerPhone": "139****3485",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "浦口区",
        "integrated": "中国通信建设第四工程局有限公司",
        "integratedPm": "卞寅",
        "integratedPhone": "158****9353",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "冯雄飞",
        "towerPhone": "139****3485",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "栖霞区",
        "integrated": "赛尔通信服务技术股份有限公司",
        "integratedPm": "高原",
        "integratedPhone": "180****3032",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "和勤通信技术有限公司",
        "towerPm": "陈樑",
        "towerPhone": "187****6000",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "秦淮区",
        "integrated": "赛尔通信服务技术股份有限公司",
        "integratedPm": "高原",
        "integratedPhone": "180****3032",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "杨瑞",
        "towerPhone": "188****9397",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "玄武区",
        "integrated": "赛尔通信服务技术股份有限公司",
        "integratedPm": "高原",
        "integratedPhone": "180****3032",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "杨瑞",
        "towerPhone": "188****9397",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320100",
        "city": "南京",
        "district": "雨花台区",
        "integrated": "赛尔通信服务技术股份有限公司",
        "integratedPm": "高原",
        "integratedPhone": "180****3032",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "冯雄飞",
        "towerPhone": "139****3485",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320600",
        "city": "南通",
        "district": "崇川区",
        "integrated": "嘉环科技股份有限公司",
        "integratedPm": "火森",
        "integratedPhone": "159****2533",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "耿军",
        "towerPhone": "180****2569",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320600",
        "city": "南通",
        "district": "港闸区",
        "integrated": "嘉环科技股份有限公司",
        "integratedPm": "任震宇",
        "integratedPhone": "139****6396",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "张大勇",
        "towerPhone": "137****5274",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320600",
        "city": "南通",
        "district": "海安县",
        "integrated": "嘉环科技股份有限公司",
        "integratedPm": "肖兵",
        "integratedPhone": "159****7386",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "李少川",
        "towerPhone": "185****5110",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320600",
        "city": "南通",
        "district": "海门市",
        "integrated": "超讯通信股份有限公司",
        "integratedPm": "刘永欢",
        "integratedPhone": "189****8830",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "吕壮",
        "towerPhone": "137****1850",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320600",
        "city": "南通",
        "district": "开发区",
        "integrated": "超讯通信股份有限公司",
        "integratedPm": "崔峰",
        "integratedPhone": "138****7919",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "陆超",
        "towerPhone": "135****8484",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320600",
        "city": "南通",
        "district": "启东市",
        "integrated": "嘉环科技股份有限公司",
        "integratedPm": "沙海军",
        "integratedPhone": "138****7369",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "章震",
        "towerPhone": "178****7378",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320600",
        "city": "南通",
        "district": "如东县",
        "integrated": "超讯通信股份有限公司",
        "integratedPm": "韦伟",
        "integratedPhone": "139****2602",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "郭亚鹏",
        "towerPhone": "187****0912",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320600",
        "city": "南通",
        "district": "如皋市",
        "integrated": "嘉环科技股份有限公司",
        "integratedPm": "杜新华",
        "integratedPhone": "159****2533",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "尤海燕",
        "towerPhone": "151****1691",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320600",
        "city": "南通",
        "district": "通州区",
        "integrated": "超讯通信股份有限公司",
        "integratedPm": "吴鹏",
        "integratedPhone": "151****0084",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "方缪生",
        "towerPhone": "157****2723",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "常熟市",
        "integrated": "和勤通信技术有限公司",
        "integratedPm": "潘国",
        "integratedPhone": "158****7279",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "和勤通信技术有限公司",
        "towerPm": "温正伟",
        "towerPhone": "137****1250",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "姑苏区",
        "integrated": "润建股份有限公司",
        "integratedPm": "王祥坤",
        "integratedPhone": "156****5678",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "嘉环科技股份有限公司",
        "towerPm": "朱海峰",
        "towerPhone": "151****8260",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "虎丘区",
        "integrated": "润建股份有限公司",
        "integratedPm": "王祥坤",
        "integratedPhone": "156****5678",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "嘉环科技股份有限公司",
        "towerPm": "朱海峰",
        "towerPhone": "151****8260",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "昆山市",
        "integrated": "江苏十方通信股份有限公司",
        "integratedPm": "梁海",
        "integratedPhone": "183****8009",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮建技术有限公司",
        "towerPm": "蒋建勇",
        "towerPhone": "177****8080",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "太仓市",
        "integrated": "江苏十方通信股份有限公司",
        "integratedPm": "梁海",
        "integratedPhone": "183****8009",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮建技术有限公司",
        "towerPm": "蒋建勇",
        "towerPhone": "177****8080",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "吴江区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "蒋建勇",
        "integratedPhone": "177****8080",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "嘉环科技股份有限公司",
        "towerPm": "朱海峰",
        "towerPhone": "151****8260",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "吴中区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "蒋建勇",
        "integratedPhone": "177****8080",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "嘉环科技股份有限公司",
        "towerPm": "朱海峰",
        "towerPhone": "151****8260",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "相城区",
        "integrated": "润建股份有限公司",
        "integratedPm": "王祥坤",
        "integratedPhone": "156****5678",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "和勤通信技术有限公司",
        "towerPm": "温正伟",
        "towerPhone": "137****1250",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "园区",
        "integrated": "润建股份有限公司",
        "integratedPm": "王祥坤",
        "integratedPhone": "156****5678",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮建技术有限公司",
        "towerPm": "蒋建勇",
        "towerPhone": "177****8080",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320500",
        "city": "苏州",
        "district": "张家港市",
        "integrated": "和勤通信技术有限公司",
        "integratedPm": "潘国",
        "integratedPhone": "158****7279",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "和勤通信技术有限公司",
        "towerPm": "温正伟",
        "towerPhone": "137****1250",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321200",
        "city": "泰州",
        "district": "高港区",
        "integrated": "广东长实通信科技有限公司",
        "integratedPm": "徐进",
        "integratedPhone": "159****1228",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "超讯通信股份有限公司",
        "towerPm": "恽剑",
        "towerPhone": "139****5567",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321200",
        "city": "泰州",
        "district": "海陵区",
        "integrated": "广东长实通信科技有限公司",
        "integratedPm": "徐进",
        "integratedPhone": "159****1228",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "超讯通信股份有限公司",
        "towerPm": "恽剑",
        "towerPhone": "139****5567",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321200",
        "city": "泰州",
        "district": "姜堰区",
        "integrated": "广东长实通信科技有限公司",
        "integratedPm": "宗雨",
        "integratedPhone": "133****3907",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "超讯通信股份有限公司",
        "towerPm": "恽剑",
        "towerPhone": "139****5567",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321200",
        "city": "泰州",
        "district": "靖江市",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "韩万里",
        "integratedPhone": "180****8652",
        "subcontract": "是",
        "subPm": "曹先",
        "subPhone": "136****7528",
        "tower": "广东长实通信科技有限公司",
        "towerPm": "张治平",
        "towerPhone": "139****6433",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321200",
        "city": "泰州",
        "district": "泰兴市",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "韩万里",
        "integratedPhone": "180****8652",
        "subcontract": "是",
        "subPm": "叶俊",
        "subPhone": "139****0822",
        "tower": "广东长实通信科技有限公司",
        "towerPm": "张治平",
        "towerPhone": "139****6433",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321200",
        "city": "泰州",
        "district": "兴化市",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "韩万里",
        "integratedPhone": "180****8652",
        "subcontract": "是",
        "subPm": "吴仁兵",
        "subPhone": "180****8316",
        "tower": "广东长实通信科技有限公司",
        "towerPm": "张治平",
        "towerPhone": "139****6433",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320200",
        "city": "无锡",
        "district": "北塘区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "陆剑波",
        "integratedPhone": "139****6339",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "杨春峰",
        "towerPhone": "178****1773",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320200",
        "city": "无锡",
        "district": "滨湖区",
        "integrated": "中国通信建设第四工程局有限公司",
        "integratedPm": "张晓晖",
        "integratedPhone": "138****3618",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "杨春峰",
        "towerPhone": "178****1773",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320200",
        "city": "无锡",
        "district": "崇安区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "陆剑波",
        "integratedPhone": "139****6339",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "杨春峰",
        "towerPhone": "178****1773",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320200",
        "city": "无锡",
        "district": "惠山区",
        "integrated": "中国通信建设第四工程局有限公司",
        "integratedPm": "张晓晖",
        "integratedPhone": "138****3618",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "和勤通信技术有限公司",
        "towerPm": "曹健",
        "towerPhone": "137****6633",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320200",
        "city": "无锡",
        "district": "江阴市",
        "integrated": "海纳实业控股集团有限公司",
        "integratedPm": "吕峰",
        "integratedPhone": "180****6525",
        "subcontract": "是",
        "subPm": "待补充",
        "subPhone": null,
        "tower": "和勤通信技术有限公司",
        "towerPm": "曹健",
        "towerPhone": "137****6633",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320200",
        "city": "无锡",
        "district": "南长区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "陆剑波",
        "integratedPhone": "139****6339",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "杨春峰",
        "towerPhone": "178****1773",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320200",
        "city": "无锡",
        "district": "锡山区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "陆剑波",
        "integratedPhone": "139****6339",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "杨春峰",
        "towerPhone": "178****1773",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320200",
        "city": "无锡",
        "district": "新吴区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "陆剑波",
        "integratedPhone": "139****6339",
        "subcontract": "是",
        "subPm": "待补充",
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "杨春峰",
        "towerPhone": "178****1773",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320200",
        "city": "无锡",
        "district": "宜兴市",
        "integrated": "润建股份有限公司",
        "integratedPm": "吕斌",
        "integratedPhone": "138****1118",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "超讯通信股份有限公司",
        "towerPm": "崔业燊",
        "towerPhone": "151****3626",
        "towerSubcontract": "是",
        "towerSubPm": "待补充",
        "towerSubPhone": null
      },
      {
        "cityCode": "321300",
        "city": "宿迁",
        "district": "沭阳县",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "陈伟",
        "integratedPhone": "151****2888",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮建技术有限公司",
        "towerPm": "曹露",
        "towerPhone": "138****7155",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321300",
        "city": "宿迁",
        "district": "泗洪县",
        "integrated": "江苏十方通信股份有限公司",
        "integratedPm": "徐帅",
        "integratedPhone": "183****4667",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "靳伟",
        "towerPhone": "159****5300",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321300",
        "city": "宿迁",
        "district": "泗阳县",
        "integrated": "江苏十方通信股份有限公司",
        "integratedPm": "徐帅",
        "integratedPhone": "183****4667",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "靳伟",
        "towerPhone": "159****5300",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321300",
        "city": "宿迁",
        "district": "宿城区",
        "integrated": "江苏十方通信股份有限公司",
        "integratedPm": "徐帅",
        "integratedPhone": "183****4667",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "靳伟",
        "towerPhone": "159****5300",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321300",
        "city": "宿迁",
        "district": "宿豫区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "陈伟",
        "integratedPhone": "151****2888",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮建技术有限公司",
        "towerPm": "曹露",
        "towerPhone": "138****7155",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "丰县",
        "integrated": "天津京信通信系统有限公司",
        "integratedPm": "李静静",
        "integratedPhone": "173****9000",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "嘉环科技股份有限公司",
        "towerPm": "渠慎波",
        "towerPhone": "139****1274",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "鼓楼区1",
        "integrated": "天津京信通信系统有限公司",
        "integratedPm": "李静静",
        "integratedPhone": "173****9000",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "嘉环科技股份有限公司",
        "towerPm": "渠慎波",
        "towerPhone": "139****1274",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "贾汪区",
        "integrated": "天津京信通信系统有限公司",
        "integratedPm": "李静静",
        "integratedPhone": "173****9000",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "嘉环科技股份有限公司",
        "towerPm": "渠慎波",
        "towerPhone": "139****1274",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "沛县",
        "integrated": "天津京信通信系统有限公司",
        "integratedPm": "李静静",
        "integratedPhone": "173****9000",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "嘉环科技股份有限公司",
        "towerPm": "渠慎波",
        "towerPhone": "139****1274",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "邳州市",
        "integrated": "中通建技术有限公司",
        "integratedPm": "马继勇",
        "integratedPhone": "151****0069",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "邱宜龙",
        "towerPhone": "188****2662",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "泉山区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "程彪",
        "integratedPhone": "133****2555",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "邱宜龙",
        "towerPhone": "188****2662",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "睢宁县",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "程彪",
        "integratedPhone": "133****2555",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "邱宜龙",
        "towerPhone": "188****2662",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "铜山区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "程彪",
        "integratedPhone": "133****2555",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "嘉环科技股份有限公司",
        "towerPm": "渠慎波",
        "towerPhone": "139****1274",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "新沂市",
        "integrated": "中通建技术有限公司",
        "integratedPm": "马继勇",
        "integratedPhone": "151****0069",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "邱宜龙",
        "towerPhone": "188****2662",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320300",
        "city": "徐州",
        "district": "云龙区",
        "integrated": "中通建技术有限公司",
        "integratedPm": "马继勇",
        "integratedPhone": "151****0069",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "电联工程技术股份有限公司",
        "towerPm": "邱宜龙",
        "towerPhone": "188****2662",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320900",
        "city": "盐城",
        "district": "滨海县",
        "integrated": "河南省通信工程局有限责任公司",
        "integratedPm": "刘正军",
        "integratedPhone": "156****6345",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "陈永春",
        "towerPhone": "153****3988",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320900",
        "city": "盐城",
        "district": "大丰区",
        "integrated": "中国通信建设第四工程局有限公司",
        "integratedPm": "李豪杰",
        "integratedPhone": "139****2675",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "严正勇",
        "towerPhone": "199****2333",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320900",
        "city": "盐城",
        "district": "东台市",
        "integrated": "中国通信建设第四工程局有限公司",
        "integratedPm": "李豪杰",
        "integratedPhone": "139****2675",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "严正勇",
        "towerPhone": "199****2333",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320900",
        "city": "盐城",
        "district": "阜宁县",
        "integrated": "河南省通信工程局有限责任公司",
        "integratedPm": "刘正军",
        "integratedPhone": "156****6345",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "陈永春",
        "towerPhone": "153****3988",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320900",
        "city": "盐城",
        "district": "建湖县",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "刘国军",
        "integratedPhone": "188****3108",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "陈永春",
        "towerPhone": "153****3988",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320900",
        "city": "盐城",
        "district": "射阳县",
        "integrated": "中国通信建设第四工程局有限公司",
        "integratedPm": "李豪杰",
        "integratedPhone": "139****2675",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "陈永春",
        "towerPhone": "153****3988",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320900",
        "city": "盐城",
        "district": "亭湖区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "刘国军",
        "integratedPhone": "188****3108",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "严正勇",
        "towerPhone": "199****2333",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320900",
        "city": "盐城",
        "district": "响水县",
        "integrated": "河南省通信工程局有限责任公司",
        "integratedPm": "刘正军",
        "integratedPhone": "156****6345",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "陈永春",
        "towerPhone": "153****3988",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "320900",
        "city": "盐城",
        "district": "盐都区",
        "integrated": "中邮建技术有限公司",
        "integratedPm": "刘国军",
        "integratedPhone": "188****3108",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "严正勇",
        "towerPhone": "199****2333",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321000",
        "city": "扬州",
        "district": "宝应县",
        "integrated": "中时讯通信建设有限公司",
        "integratedPm": "郦宝鹏",
        "integratedPhone": "152****2215",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "赖志伟",
        "towerPhone": "189****7169",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321000",
        "city": "扬州",
        "district": "高邮市",
        "integrated": "润建股份有限公司",
        "integratedPm": "刘祥",
        "integratedPhone": "139****3759",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "吴佳炜",
        "towerPhone": "159****3402",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321000",
        "city": "扬州",
        "district": "广陵区",
        "integrated": "润建股份有限公司",
        "integratedPm": "刘祥",
        "integratedPhone": "139****3759",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "吴佳炜",
        "towerPhone": "159****3402",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321000",
        "city": "扬州",
        "district": "邗江区",
        "integrated": "中时讯通信建设有限公司",
        "integratedPm": "郦宝鹏",
        "integratedPhone": "152****2215",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "赖志伟",
        "towerPhone": "189****7169",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321000",
        "city": "扬州",
        "district": "江都区",
        "integrated": "润建股份有限公司",
        "integratedPm": "刘祥",
        "integratedPhone": "139****3759",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "吴佳炜",
        "towerPhone": "159****3402",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321000",
        "city": "扬州",
        "district": "仪征市",
        "integrated": "中时讯通信建设有限公司",
        "integratedPm": "郦宝鹏",
        "integratedPhone": "152****2215",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "中邮科通信技术股份有限公司",
        "towerPm": "赖志伟",
        "towerPhone": "189****7169",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321100",
        "city": "镇江",
        "district": "丹徒区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "朱鹏程",
        "integratedPhone": "180****9595",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "韩俊峰",
        "towerPhone": "134****8215",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321100",
        "city": "镇江",
        "district": "丹阳市",
        "integrated": "和勤通信技术有限公司",
        "integratedPm": "张政",
        "integratedPhone": "151****9581",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "鲍迪",
        "towerPhone": "175****3224",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321100",
        "city": "镇江",
        "district": "京口区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "朱鹏程",
        "integratedPhone": "180****9595",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "韩俊峰",
        "towerPhone": "134****8215",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321100",
        "city": "镇江",
        "district": "句容市",
        "integrated": "和勤通信技术有限公司",
        "integratedPm": "张政",
        "integratedPhone": "151****9581",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "润建股份有限公司",
        "towerPm": "鲍迪",
        "towerPhone": "175****3224",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321100",
        "city": "镇江",
        "district": "润州区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "朱鹏程",
        "integratedPhone": "180****9595",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "韩俊峰",
        "towerPhone": "134****8215",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321100",
        "city": "镇江",
        "district": "扬中市",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "朱鹏程",
        "integratedPhone": "180****9595",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "韩俊峰",
        "towerPhone": "134****8215",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      },
      {
        "cityCode": "321100",
        "city": "镇江",
        "district": "镇江新区",
        "integrated": "中通服网盈科技有限公司",
        "integratedPm": "朱鹏程",
        "integratedPhone": "180****9595",
        "subcontract": "否",
        "subPm": null,
        "subPhone": null,
        "tower": "广东长实通信科技有限公司",
        "towerPm": "韩俊峰",
        "towerPhone": "134****8215",
        "towerSubcontract": "否",
        "towerSubPm": null,
        "towerSubPhone": null
      }
    ],
    "certRequirements": [
      {
        "name": "一体业务初级认证",
        "target": "100%"
      },
      {
        "name": "一体业务中级认证",
        "target": "85%"
      },
      {
        "name": "两翼业务技能认证",
        "target": "50%"
      },
      {
        "name": "特种作业人员持证",
        "target": "100%"
      },
      {
        "name": "专兼职安全管理人员持证",
        "target": "100%"
      }
    ],
    "certProgress": [
      {
        "name": "安全管理人员",
        "value": "专职 0 人 / 兼职 14 人；持证 14 人，持证率 100%"
      },
      {
        "name": "特种作业证",
        "value": "登高证累计 127 人；电工证累计 119 人"
      },
      {
        "name": "专项培训",
        "value": "组织特种作业认证培训 2 次"
      }
    ]
  },
  "quality": {
    "source": "27年.xmind",
    "note": "工单质检与及时率待接入",
    "metrics": [
      {
        "key": "double",
        "name": "安全双打卡",
        "value": null,
        "target": null,
        "source": "运维监控系统 / PMS"
      },
      {
        "key": "inspection",
        "name": "巡检工单",
        "value": null,
        "target": null,
        "source": "运维监控系统"
      },
      {
        "key": "hazard",
        "name": "隐患工单及时率",
        "value": null,
        "target": null,
        "source": "运维监控系统"
      }
    ],
    "records": []
  },
  "score12": {
    "source": "27年.xmind / JYC待办.xlsx · 工作进展（11月）",
    "note": "累计记分与扣罚来自工作进展表；记分明细待接入",
    "summary": {
      "units": null,
      "deducted": 146,
      "warnings": null,
      "amount": 22900,
      "period": "截至2026年11月"
    },
    "records": []
  },
  "alerts": {
    "source": "27年.xmind / OA信息文件 · 代维车辆配置管理-导出.xls",
    "note": "证件预警待接入；车辆保险按 2026-11-30 起 90 天内到期统计，按地市汇总；年检与违章字段未包含在 OA 导出中",
    "credentials": {
      "expiring": null,
      "expired": null,
      "records": []
    },
    "vehicles": {
      "inspection": null,
      "insurance": 166,
      "violations": null,
      "records": [
        { "object": "无锡市", "type": "保险临期 20 辆", "due": "最早 2026-12-10", "status": "临期" },
        { "object": "盐城市", "type": "保险临期 20 辆", "due": "最早 2026-12-10", "status": "临期" },
        { "object": "南通市", "type": "保险临期 9 辆", "due": "最早 2026-12-13", "status": "临期" },
        { "object": "南京市", "type": "保险临期 20 辆", "due": "最早 2026-12-14", "status": "临期" },
        { "object": "苏州市", "type": "保险临期 31 辆", "due": "最早 2026-12-16", "status": "临期" },
        { "object": "常州市", "type": "保险临期 14 辆", "due": "最早 2026-12-20", "status": "临期" },
        { "object": "宿迁市", "type": "保险临期 8 辆", "due": "最早 2026-12-21", "status": "临期" },
        { "object": "淮安市", "type": "保险临期 3 辆", "due": "最早 2026-12-24", "status": "临期" },
        { "object": "徐州市", "type": "保险临期 8 辆", "due": "最早 2026-12-28", "status": "临期" },
        { "object": "扬州市", "type": "保险临期 9 辆", "due": "最早 2027-01-05", "status": "临期" },
        { "object": "泰州市", "type": "保险临期 10 辆", "due": "最早 2027-01-07", "status": "临期" },
        { "object": "镇江市", "type": "保险临期 6 辆", "due": "最早 2027-01-14", "status": "临期" },
        { "object": "连云港市", "type": "保险临期 8 辆", "due": "最早 2027-01-17", "status": "临期" }
      ]
    }
  },
  "costs": {
    "source": "27年.xmind",
    "note": "份额使用、续签、维改、费用、报账与打分待接入；合同额与到期复用 contracts",
    "shareUsage": [],
    "renewals": [],
    "modifications": [],
    "categories": [
      {
        "key": "maintain",
        "name": "维护维保",
        "amount": null
      },
      {
        "key": "modify",
        "name": "维改",
        "amount": null
      },
      {
        "key": "rectify",
        "name": "铁塔隐患整治",
        "amount": null
      },
      {
        "key": "room",
        "name": "机房机柜",
        "amount": null,
        "note": "归综合代维"
      }
    ],
    "reimbursements": [],
    "monthlyScores": []
  },
  "knowledge": {
    "source": "JYC待办.xlsx · 链接、评价细则、工作进展（11月）",
    "note": "文档名称来自原表；部分仅有文档名、没有可用链接，已标注“原文待接入”",
    "categories": [
      {
        "key": "safety",
        "name": "安全"
      },
      {
        "key": "policy",
        "name": "制度文件"
      },
      {
        "key": "manual",
        "name": "指导手册"
      },
      {
        "key": "case",
        "name": "案例经验"
      }
    ],
    "documents": [
      {
        "title": "江苏运维条线事项",
        "category": "safety",
        "source": "金山文档",
        "href": "https://www.kdocs.cn/l/cdG4hffAO1Y2"
      },
      {
        "title": "江源（备忘录）",
        "category": "safety",
        "source": "金山文档",
        "href": "https://www.kdocs.cn/l/ckGUvTeH8UQQ"
      },
      {
        "title": "2026年运维部重点工作",
        "category": "policy",
        "source": "总部指标 · 金山文档",
        "href": "https://www.kdocs.cn/l/cfrmyIzTsNsv"
      },
      {
        "title": "运维条线安全生产治本攻坚“效能提升年”工作开展情况",
        "category": "policy",
        "source": "腾讯文档 · 原表未附链接"
      },
      {
        "title": "江苏铁塔运营维护安全生产治本攻坚2026“效能提升年”工作方案",
        "category": "policy",
        "source": "工作进展表"
      },
      {
        "title": "江苏铁塔塔类项目交维验收管理办法",
        "category": "manual",
        "source": "工作进展表"
      },
      {
        "title": "两翼设备建设与交维标准化手册",
        "category": "manual",
        "source": "工作进展表"
      },
      {
        "title": "无人机情况",
        "category": "manual",
        "source": "腾讯文档 · 原表未附链接"
      },
      {
        "title": "江苏运维条线创新工作汇总",
        "category": "case",
        "source": "腾讯文档 · 原表未附链接"
      }
    ]
  },
  "meetings": {
    "source": "JYC待办.xlsx · 地市、工作进展（11月）",
    "note": "AI调度会、省安全例会与活动来自原表；地市重点工作、交流单位与会议明细待接入",
    "monthly": [
      {
        "city": "320100",
        "month": "11月",
        "ai": "是",
        "focus": null,
        "status": null
      },
      {
        "city": "320200",
        "month": "11月",
        "ai": "本次",
        "focus": null,
        "status": null
      },
      {
        "city": "320300",
        "month": "11月",
        "ai": "是",
        "focus": null,
        "status": null
      },
      {
        "city": "320400",
        "month": "11月",
        "ai": null,
        "focus": null,
        "status": null
      },
      {
        "city": "320500",
        "month": "11月",
        "ai": "是",
        "focus": null,
        "status": null
      },
      {
        "city": "320600",
        "month": "11月",
        "ai": "是",
        "focus": null,
        "status": null
      },
      {
        "city": "320700",
        "month": "11月",
        "ai": null,
        "focus": null,
        "status": null
      },
      {
        "city": "320800",
        "month": "11月",
        "ai": null,
        "focus": null,
        "status": null
      },
      {
        "city": "320900",
        "month": "11月",
        "ai": "本次",
        "focus": null,
        "status": null
      },
      {
        "city": "321000",
        "month": "11月",
        "ai": null,
        "focus": null,
        "status": null
      },
      {
        "city": "321100",
        "month": "11月",
        "ai": null,
        "focus": null,
        "status": null
      },
      {
        "city": "321200",
        "month": "11月",
        "ai": null,
        "focus": null,
        "status": null
      },
      {
        "city": "321300",
        "month": "11月",
        "ai": null,
        "focus": null,
        "status": null
      }
    ],
    "partner": {
      "exchangeUnits": [],
      "records": [
        {
          "title": "合作伙伴月度现场抽查",
          "date": "每月",
          "focus": "每月组织现场抽查 1 次，未发现问题",
          "status": "已完成"
        }
      ],
      "todos": [
        {
          "item": "按季度向总部报送考核结果应用情况",
          "owner": "省公司",
          "deadline": "发文后",
          "status": "待启动"
        },
        {
          "item": "老旧铁塔专项检测按月汇报",
          "owner": "地市",
          "deadline": "按月",
          "status": "进行中"
        }
      ]
    },
    "safety": {
      "period": "截至2026年11月",
      "count": 10,
      "attendees": 306,
      "format": "各代维单位省级负责人现场参会，地市安全及代维管理员视频参加",
      "contents": [
        "通报各项隐患排查整治工作进展及存在的问题",
        "学习总部、管局下发的文件及各类警示案例",
        "安全监管记分及扣罚情况通报"
      ],
      "activities": [
        {
          "date": "2026-05-12",
          "title": "全省防汛专项演练",
          "focus": "配合省通信管理局组织",
          "status": "已完成"
        },
        {
          "date": "2026-05-27",
          "title": "上半年安全生产警示教育",
          "focus": "现场与视频结合；高空、吊装、电工等高风险作业规范及行业事故案例",
          "status": "已完成"
        }
      ]
    }
  },
  "hqAssessment": {
    "source": "JYC待办.xlsx · 中国铁塔运维条线2026安全生产“效能提升年”评价细则",
    "note": "总分构成、指标定义、评价规则与加扣分口径来自原表；当前值与得分待接入",
    "total": [
      {
        "name": "隐患",
        "score": 30
      },
      {
        "name": "作业现场",
        "score": 30
      },
      {
        "name": "交维",
        "score": 20
      },
      {
        "name": "培训",
        "score": 10
      },
      {
        "name": "伙伴",
        "score": 10
      },
      {
        "name": "加扣分",
        "score": 5,
        "adjust": true
      }
    ],
    "indicators": [
      {
        "no": 1,
        "name": "隐患排查覆盖率",
        "maxScore": 10,
        "target": "100%",
        "source": "运维监控系统、专业网管数据",
        "cycle": "排查：月度通报，年度考核",
        "definition": "隐患排查覆盖率=完成排查的一体两翼站址数/应排查一体两翼总站址总数*100%。",
        "rule": "隐患排查覆盖率：100%得满分，每低于0.1%扣0.2分。",
        "link": {
          "label": "巡检与隐患",
          "href": "#/inspection"
        }
      },
      {
        "no": 2,
        "name": "隐患处理及时率",
        "maxScore": 20,
        "target": "95%",
        "source": "运维监控系统、专业网管数据",
        "cycle": "整治：按月取数，年度考核，取全年每月系统数据综合完成率。",
        "definition": "隐患处理及时率=超90天隐患闭环及时率*60%+重大隐患动态清零率*40%。（1）超90天隐患闭环及时率=（1-超90天隐患未闭环工单数/总隐患工单数）*100%。（2）重大隐患动态清零率=（1-45天内累计未完成整改的重大隐患数/45天内累计上报的重大隐患总数）*100%。注：隐患闭环是指隐患录入至结果验收环节；重大隐患应在45天内完成。",
        "rule": "隐患处理及时率：95%及以上得满分，其余线性得分。",
        "link": {
          "label": "巡检与隐患",
          "href": "#/inspection"
        }
      },
      {
        "no": 3,
        "name": "高危作业监督合规率",
        "maxScore": 15,
        "target": "95%",
        "source": "PMS系统、运维监控系统",
        "cycle": "按月取数，年度考核；取全年历次检查的综合合格率。",
        "definition": "高危作业监督合规率=高危作业报告上报合规率*40%+总部复核合格率*60%。（1）高危作业报告上报合规率=各省上报高危作业监督报告合规数÷各省应上报高危作业监督报告总数*100%。（2）总部复核合格率=总部复核高危作业合格项目数量÷总部复核高危作业项目总数量*100%。",
        "rule": "高危作业监督合规率95%及以上，其余线性得分。",
        "link": {
          "label": "检查管理",
          "href": "#/inspection-check"
        },
        "gap": "PMS 高危作业数据未接入"
      },
      {
        "no": 4,
        "name": "双打卡监督合规率",
        "maxScore": 15,
        "target": "100%",
        "source": "PMS系统、运维监控系统",
        "cycle": "按月取数，年度考核；取全年历次检查的综合合格率。",
        "definition": "双打卡监督合规率=检查任务落实率*40%+总部复核合格率*60%。（1）检查任务落实率=各省检查双打卡工单数量÷各省双打卡总工单数*100%。注：运维系统双打卡检查数量不少于总打卡工单的2%；PMS系统检查数量不少于总打卡工单的3%。（2）总部复核合格率=总部复核双打卡合格工单数÷总部复核双打卡工单总数*100%。",
        "rule": "双打卡监督合规率100%得满分，其余线性得分。",
        "link": {
          "label": "检查管理",
          "href": "#/inspection-check"
        },
        "gap": "双打卡工单数据未接入"
      },
      {
        "no": 5,
        "name": "运维部抽查合格率",
        "maxScore": 6,
        "target": "95%",
        "source": "互联网检查、现场检查",
        "cycle": "按月取数，年度考核；取全年历次检查的综合合格率。",
        "definition": "运维部抽查合格率=总部抽检交维合格项目数÷总部抽检交维项目总数*100%。",
        "rule": "95%及以上得满分，其余线性得分。",
        "link": {
          "label": "交维管理",
          "href": "#/handover"
        },
        "gap": "交维验收抽查数据未接入"
      },
      {
        "no": 6,
        "name": "质监部检查合格率",
        "maxScore": 14,
        "target": "95%",
        "source": "互联网检查、现场检查",
        "cycle": "按月取数，年度考核；取全年历次检查的综合合格率。",
        "definition": "质监部检查合格率=质监部检查交维合格项目数÷质监部检查项目总数*100%。",
        "rule": "95%及以上得满分，其余线性得分。",
        "link": {
          "label": "交维管理",
          "href": "#/handover"
        },
        "gap": "质监检查数据未接入"
      },
      {
        "no": 7,
        "name": "培训学时完成率",
        "maxScore": 4,
        "target": "100%",
        "source": "铁塔E学平台",
        "cycle": "专项开展，年度考核。",
        "definition": "安全培训学时完成率=各省运维条线完成学习时长人数/各省运维条线应完成学习时长人数*100%。",
        "rule": "100%得满分，其余线性得分。",
        "gap": "铁塔E学平台未接入"
      },
      {
        "no": 8,
        "name": "考试通过率",
        "maxScore": 6,
        "target": "100%",
        "source": "铁塔E学平台",
        "cycle": "专项开展，年度考核。",
        "definition": "培训考试通过率=各省运维条线培训考试一次通过人数/各省运维条线参加培训考试总人数*100%。",
        "rule": "100%得满分，其余线性得分。",
        "gap": "铁塔E学平台未接入"
      },
      {
        "no": 9,
        "name": "技能认证达成率",
        "maxScore": 5,
        "target": "初级100% / 中级85% / 两翼50%",
        "source": "铁塔E学平台、运维监控系统",
        "cycle": "按月通报，年度考核。",
        "definition": "代维人员技能认证目标达成率=一体业务初级认证完成率*40%+中级认证完成率*30%+两翼业务技能认证完成率*30%。注：目标为初级认证100%、中级认证85%，两翼业务认证50%。",
        "rule": "100%得满分，其余线性得分。",
        "link": {
          "label": "资源能力 · 证件",
          "href": "#/resources/certs"
        },
        "gap": "技能认证字段未接入"
      },
      {
        "no": 10,
        "name": "特种作业持证率",
        "maxScore": 5,
        "target": "100%",
        "source": "铁塔E学平台、运维监控系统",
        "cycle": "按月通报，年度考核。",
        "definition": "特种作业持证率=代维人员持特种作业证人数/代维人员应持特种作业证总人数*50%+抽查特种作业持证合格人数/抽查特种作业持证总人数*50%。",
        "rule": "100%得满分，其余线性得分。",
        "link": {
          "label": "资源能力 · 证件",
          "href": "#/resources/certs"
        },
        "gap": "特种作业证字段未接入"
      }
    ],
    "adjustments": [
      {
        "no": 1,
        "title": "人员履职能力",
        "text": "运维条线专兼职安全管理人员获得注册安全工程师（中级）证书，加0.5分/人次，省运维部安全主管未获得当地通信管理局颁发的安全生产管理人员B证、地市运维部安全主管未活动当地通信管理局颁发的安全生产管理人员B证或C证，扣0.2分/人次。"
      },
      {
        "no": 2,
        "title": "运营商拓展业务安全生产管理",
        "text": "对运营商拓展业务项目合同进行现场抽查，每发现1个不合格项目合同扣1.5分，最多不超过4.5分。"
      },
      {
        "no": 3,
        "title": "服务支撑",
        "text": "完成总部或安全生产监管、主管部门安排的与安全生产相关的工作任务或工作事项，视参与程度和工作成效，加0.5-2分/次。"
      },
      {
        "no": 4,
        "title": "问责追责",
        "text": "因双打卡、工程质量等问题被总部通报批评、约谈、督办，每次扣0.5分，同一事项被约谈2次及以上，加倍扣分。"
      }
    ]
  },
  "dismantleSafety": {
    "standards": [
      {
        "name": "分级审批",
        "value": "拆塔作业分级审批"
      },
      {
        "name": "按月台账",
        "value": "2026 年 12 月底"
      },
      {
        "name": "视频监管",
        "value": "拆塔拆站全量视频连线 · 和对讲留痕"
      },
      {
        "name": "双打卡检查",
        "value": "运维 ≥2% / PMS ≥3%"
      },
      {
        "name": "高危作业监督合规率",
        "value": "目标 95%"
      },
      {
        "name": "双打卡合规率",
        "value": "目标 100%"
      }
    ],
    "metrics": [
      {
        "name": "拆塔站次",
        "value": null
      },
      {
        "name": "视频次数",
        "value": null
      },
      {
        "name": "合格率",
        "value": null
      },
      {
        "name": "问题数",
        "value": null
      }
    ],
    "note": "拆塔站次、视频次数、合格率、问题数待接入"
  }
};
