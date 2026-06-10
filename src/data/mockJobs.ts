import { JobPosting } from '../types';

export const mockJobs: JobPosting[] = [
  {
    id: 'jd-1', title: '产品经理实习生', company: '字节跳动', city: '北京',
    salary: '200-300元/天', type: '实习', category: '产品',
    description: '负责抖音电商产品的需求分析和功能设计，参与产品规划与迭代，协调研发、设计资源推动产品上线。',
    requirements: ['本科及以上学历', '熟悉产品设计流程', '具备数据分析能力', '有产品实习经验优先', '熟练使用Axure/Figma'],
    keywords: ['产品设计', '数据分析', '用户调研', '需求文档', 'Axure', 'Figma', 'A/B测试', '用户增长', '竞品分析'],
    postedDate: '2026-06-01'
  },
  {
    id: 'jd-2', title: '前端开发工程师', company: '腾讯', city: '深圳',
    salary: '20-35K', type: '校招', category: '前端',
    description: '参与腾讯云控制台前端开发，负责核心业务模块的设计与实现，持续优化前端性能和用户体验。',
    requirements: ['计算机相关专业本科及以上', '掌握HTML/CSS/JavaScript', '熟悉React或Vue框架', '了解Node.js', '有开源项目经验优先'],
    keywords: ['React', 'TypeScript', 'Node.js', 'Webpack', 'CSS3', '性能优化', '响应式设计', 'Git', '前端工程化'],
    postedDate: '2026-06-03'
  },
  {
    id: 'jd-3', title: '后端开发实习生', company: '阿里巴巴', city: '杭州',
    salary: '250-350元/天', type: '实习', category: '后端',
    description: '参与淘宝核心交易链路的后端开发，负责微服务架构下的服务设计与实现，保障系统高可用。',
    requirements: ['计算机相关专业', '熟悉Java或Go语言', '了解数据库设计', '有分布式系统基础知识', '良好的算法基础'],
    keywords: ['Java', 'Go', 'MySQL', 'Redis', '微服务', '分布式系统', '高并发', 'Spring Boot', '消息队列'],
    postedDate: '2026-06-02'
  },
  {
    id: 'jd-4', title: '数据分析师', company: '美团', city: '北京',
    salary: '15-25K', type: '校招', category: '数据',
    description: '负责美团外卖业务数据分析，搭建数据指标体系，通过数据驱动业务增长决策。',
    requirements: ['统计学/数学/计算机相关专业', '熟练使用SQL', '掌握Python/R', '有数据可视化经验', '良好的业务理解能力'],
    keywords: ['SQL', 'Python', '数据可视化', 'Tableau', '统计学', 'A/B测试', '用户画像', '漏斗分析', '指标体系'],
    postedDate: '2026-06-05'
  },
  {
    id: 'jd-5', title: '运营专员', company: '小红书', city: '上海',
    salary: '12-20K', type: '校招', category: '运营',
    description: '负责小红书社区内容运营，策划并执行线上活动，提升用户活跃度和内容消费。',
    requirements: ['本科及以上学历', '优秀的文案能力', '熟悉主流社交媒体', '数据分析基本功', '有创意策划能力'],
    keywords: ['内容运营', '活动策划', '数据分析', '用户运营', '社群运营', '文案撰写', '新媒体', '用户增长'],
    postedDate: '2026-06-04'
  },
  {
    id: 'jd-6', title: '产品运营实习生', company: '网易', city: '广州',
    salary: '150-200元/天', type: '实习', category: '运营',
    description: '协助有道词典产品运营工作，包括用户反馈收集、数据分析、竞品调研等。',
    requirements: ['本科在读', '良好的沟通能力', '对教育产品有兴趣', '有运营相关经验优先'],
    keywords: ['产品运营', '用户反馈', '竞品分析', '数据分析', '用户调研', '活动运营'],
    postedDate: '2026-06-06'
  },
  {
    id: 'jd-7', title: 'Java开发工程师', company: '百度', city: '北京',
    salary: '18-30K', type: '校招', category: '后端',
    description: '负责百度搜索核心业务后端开发，参与大规模分布式系统的架构设计与优化。',
    requirements: ['计算机相关专业本科及以上', '精通Java', '熟悉Spring框架', '了解分布式系统', '有ACM竞赛经验优先'],
    keywords: ['Java', 'Spring Cloud', 'MySQL', 'Elasticsearch', '分布式系统', '微服务', '系统设计', '性能优化'],
    postedDate: '2026-06-01'
  },
  {
    id: 'jd-8', title: 'iOS开发工程师', company: '快手', city: '北京',
    salary: '20-35K', type: '校招', category: '客户端',
    description: '负责快手App iOS端的功能开发和性能优化，参与新技术的探索和落地。',
    requirements: ['计算机相关专业', '熟悉Objective-C/Swift', '了解iOS系统框架', '有App开发经验'],
    keywords: ['Swift', 'Objective-C', 'iOS开发', 'UIKit', '性能优化', 'Git', 'MVVM', '网络编程'],
    postedDate: '2026-06-07'
  },
  {
    id: 'jd-9', title: 'UI/UX设计师', company: '字节跳动', city: '上海',
    salary: '15-25K', type: '校招', category: '设计',
    description: '负责飞书产品的UI/UX设计，参与设计系统的建设和维护。',
    requirements: ['设计相关专业', '熟练使用Figma/Sketch', '有完整的设计作品集', '理解交互设计原则'],
    keywords: ['Figma', 'Sketch', 'UI设计', 'UX设计', '设计系统', '交互设计', '用户研究', '视觉设计'],
    postedDate: '2026-06-08'
  },
  {
    id: 'jd-10', title: '算法工程师', company: '商汤科技', city: '北京',
    salary: '25-40K', type: '校招', category: '算法',
    description: '负责计算机视觉算法的研究与落地，参与核心算法的优化和部署。',
    requirements: ['硕士及以上学历', '扎实的机器学习基础', '熟练使用PyTorch/TensorFlow', '有论文发表经验优先'],
    keywords: ['Python', 'PyTorch', '深度学习', '计算机视觉', 'TensorFlow', '模型部署', 'ONNX', '算法优化'],
    postedDate: '2026-06-09'
  },
  {
    id: 'jd-11', title: '测试开发工程师', company: '华为', city: '深圳',
    salary: '18-28K', type: '校招', category: '测试',
    description: '负责5G通信产品的自动化测试框架搭建，开发测试工具平台。',
    requirements: ['计算机相关专业', '熟悉Python/Java', '了解自动化测试框架', '有Linux使用经验'],
    keywords: ['Python', '自动化测试', 'Selenium', 'Jenkins', 'Linux', 'CI/CD', '性能测试', '测试用例设计'],
    postedDate: '2026-06-03'
  },
  {
    id: 'jd-12', title: '产品经理', company: '滴滴', city: '北京',
    salary: '20-30K', type: '校招', category: '产品',
    description: '负责滴滴出行核心体验产品设计，定义产品策略并推动落地。',
    requirements: ['本科及以上学历', '逻辑思维清晰', '有产品实习经验优先', '对出行行业有热情'],
    keywords: ['产品规划', '需求分析', '用户体验', '数据分析', '项目管理', '竞品调研', '交互设计'],
    postedDate: '2026-06-10'
  },
  {
    id: 'jd-13', title: '前端开发实习生', company: '蚂蚁集团', city: '杭州',
    salary: '250-350元/天', type: '实习', category: '前端',
    description: '参与支付宝小程序前端开发，负责业务组件的开发与维护。',
    requirements: ['计算机相关专业', '熟悉React/Vue', '了解前端工程化', '有项目经验优先'],
    keywords: ['React', 'Vue', 'JavaScript', 'CSS', '小程序开发', 'TypeScript', '前端性能', '组件化'],
    postedDate: '2026-06-05'
  },
  {
    id: 'jd-14', title: '数据开发工程师', company: '京东', city: '北京',
    salary: '18-30K', type: '校招', category: '数据',
    description: '负责京东数据仓库建设，开发ETL流程，支持业务数据分析需求。',
    requirements: ['计算机相关专业', '熟悉SQL', '了解Hadoop/Spark', '有数据仓库理论基础'],
    keywords: ['SQL', 'Hadoop', 'Spark', 'ETL', '数据仓库', 'Hive', 'Flink', '数据建模'],
    postedDate: '2026-06-02'
  },
  {
    id: 'jd-15', title: 'Android开发工程师', company: '小米', city: '北京',
    salary: '18-30K', type: '校招', category: '客户端',
    description: '负责MIUI系统应用的Android端开发，参与系统级功能的设计与实现。',
    requirements: ['计算机相关专业', '熟悉Java/Kotlin', '了解Android系统架构', '有App开发经验'],
    keywords: ['Kotlin', 'Java', 'Android', 'MVVM', 'Jetpack', 'Git', '性能优化', '多线程'],
    postedDate: '2026-06-06'
  },
  {
    id: 'jd-16', title: '增长产品经理', company: '拼多多', city: '上海',
    salary: '20-35K', type: '校招', category: '产品',
    description: '负责拼多多用户增长策略制定与执行，通过数据驱动增长实验。',
    requirements: ['本科及以上学历', '数据敏感度强', '有A/B测试经验', '对电商增长有热情'],
    keywords: ['用户增长', 'A/B测试', '数据分析', '增长策略', '用户拉新', '留存优化', '漏斗分析'],
    postedDate: '2026-06-08'
  },
  {
    id: 'jd-17', title: 'Golang后端开发', company: 'B站', city: '上海',
    salary: '20-35K', type: '校招', category: '后端',
    description: '负责B站弹幕和评论系统的后端开发，支持高并发场景下的服务优化。',
    requirements: ['计算机相关专业', '熟悉Go语言', '了解微服务架构', '有高并发系统经验优先'],
    keywords: ['Go', '微服务', 'Redis', 'Kafka', '高并发', 'gRPC', 'MySQL', '系统设计'],
    postedDate: '2026-06-04'
  },
  {
    id: 'jd-18', title: 'NLP算法工程师', company: '科大讯飞', city: '合肥',
    salary: '20-35K', type: '校招', category: '算法',
    description: '负责自然语言处理算法的研发，包括文本分类、情感分析、命名实体识别等。',
    requirements: ['硕士及以上学历', '熟悉NLP相关算法', '熟练使用Python', '有深度学习经验'],
    keywords: ['NLP', 'Python', 'BERT', '文本分类', 'PyTorch', 'Transformer', '情感分析', '命名实体识别'],
    postedDate: '2026-06-07'
  },
  {
    id: 'jd-19', title: '品牌营销专员', company: '宝洁', city: '广州',
    salary: '12-18K', type: '校招', category: '市场',
    description: '负责品牌营销活动的策划与执行，管理社交媒体内容，分析营销效果。',
    requirements: ['本科及以上学历', '优秀的沟通能力', '对快消行业有热情', '英文流利'],
    keywords: ['品牌营销', '社交媒体', '活动策划', '数据分析', '内容营销', 'PPT', '市场调研'],
    postedDate: '2026-06-09'
  },
  {
    id: 'jd-20', title: 'DevOps工程师', company: 'OPPO', city: '深圳',
    salary: '15-25K', type: '校招', category: '运维',
    description: '负责CI/CD流水线建设，容器化平台运维，保障业务系统的稳定运行。',
    requirements: ['计算机相关专业', '熟悉Linux', '了解Docker/K8s', '有Shell/Python脚本能力'],
    keywords: ['Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Jenkins', 'Ansible', '监控', 'Shell'],
    postedDate: '2026-06-03'
  }
];
