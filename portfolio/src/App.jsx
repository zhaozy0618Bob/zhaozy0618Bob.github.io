import { useEffect, useMemo, useState } from 'react'
import {
  HashRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'
import { categories, getPost, posts, tags } from './posts.js'

const navigation = [
  { label: '文章', to: '/posts' },
  { label: '分类', to: '/categories' },
  { label: '标签', to: '/tags' },
  { label: '关于', to: '/about' },
  { label: '联系', to: '/contact' },
]

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

function formatDate(value) {
  return dateFormatter.format(new Date(`${value}T00:00:00+08:00`))
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="site-brand" to="/" aria-label="返回首页">
          <span className="brand-symbol">Z</span>
          <span>
            <strong>Zheyan Notes</strong>
            <small>农业经济与供应链</small>
          </span>
        </Link>

        <button
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          type="button"
          aria-label="打开导航"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="主导航">
          <NavLink to="/" end>
            首页
          </NavLink>
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <a className="header-mail" href="mailto:2023315622@stu.ynau.edu.cn">
          写信给我
        </a>
      </div>
    </header>
  )
}

function AuthorCard({ compact = false }) {
  return (
    <section className={`author-card ${compact ? 'is-compact' : ''}`}>
      <div className="author-avatar">
        <img src="/portrait.png" alt="赵喆彦" />
      </div>
      <div>
        <p className="eyebrow">About the author</p>
        <h3>赵喆彦</h3>
        <p>
          农林经济管理本科生，专业排名 3/91。记录农业供应链、产业研究与跨境运营中的数据、方法和项目复盘。
        </p>
        <div className="author-facts">
          <span>GPA 3.5/4.0</span>
          <span>IELTS 6.5</span>
          <span>Python · EViews</span>
        </div>
        <Link className="text-link" to="/about">
          查看完整介绍 <ArrowIcon />
        </Link>
      </div>
    </section>
  )
}

function Sidebar({ activeCategory, activeTag }) {
  return (
    <aside className="sidebar">
      <AuthorCard compact />

      <section className="sidebar-section">
        <div className="sidebar-heading">
          <h2>分类</h2>
          <Link to="/categories">全部</Link>
        </div>
        <div className="category-list">
          {categories.map((category) => (
            <Link
              className={activeCategory === category.name ? 'is-active' : ''}
              key={category.name}
              to={`/categories/${encodeURIComponent(category.name)}`}
            >
              <span>{category.name}</span>
              <span>{category.count}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sidebar-section">
        <div className="sidebar-heading">
          <h2>热门标签</h2>
          <Link to="/tags">全部</Link>
        </div>
        <div className="sidebar-tags">
          {tags.slice(0, 14).map((tag) => (
            <Link
              className={activeTag === tag.name ? 'is-active' : ''}
              key={tag.name}
              to={`/tags/${encodeURIComponent(tag.name)}`}
            >
              {tag.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="sidebar-note">
        <span>Research note</span>
        <p>目前收录 5 个完整项目与 1 篇采购实习复盘。</p>
        <a href="mailto:2023315622@stu.ynau.edu.cn">交流或指正 →</a>
      </section>
    </aside>
  )
}

function PostMeta({ post }) {
  return (
    <div className="post-meta">
      <Link to={`/categories/${encodeURIComponent(post.category)}`}>{post.category}</Link>
      <span>{formatDate(post.date)}</span>
      <span>{post.readTime}</span>
    </div>
  )
}

function FeaturedPost({ post }) {
  return (
    <article className="featured-post">
      <Link className="featured-image" to={`/posts/${post.slug}`}>
        <img src={post.image} alt="" />
      </Link>
      <div className="featured-copy">
        <PostMeta post={post} />
        <h2>
          <Link to={`/posts/${post.slug}`}>{post.title}</Link>
        </h2>
        <p>{post.excerpt}</p>
        <div className="tag-row">
          {post.tags.slice(0, 3).map((tag) => (
            <Link key={tag} to={`/tags/${encodeURIComponent(tag)}`}>
              {tag}
            </Link>
          ))}
        </div>
        <Link className="read-link" to={`/posts/${post.slug}`}>
          阅读全文 <ArrowIcon />
        </Link>
      </div>
    </article>
  )
}

function PostListItem({ post }) {
  return (
    <article className="post-list-item">
      <Link className="post-thumb" to={`/posts/${post.slug}`}>
        <img src={post.image} alt="" />
      </Link>
      <div className="post-list-copy">
        <PostMeta post={post} />
        <h2>
          <Link to={`/posts/${post.slug}`}>{post.title}</Link>
        </h2>
        <p>{post.excerpt}</p>
        <div className="tag-row">
          {post.tags.slice(0, 4).map((tag) => (
            <Link key={tag} to={`/tags/${encodeURIComponent(tag)}`}>
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </article>
  )
}

function PageIntro({ eyebrow, title, description }) {
  return (
    <header className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  )
}

function HomePage() {
  const featured = posts.find((post) => post.featured) || posts[0]
  const list = posts.filter((post) => post.slug !== featured.slug)

  return (
    <>
      <section className="blog-hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">Agricultural economics · Supply chain · Data</p>
            <h1>研究过程，<br />值得被写清楚。</h1>
            <p className="hero-lead">
              记录农业供应链、产业研究与跨境运营中的具体问题、数据来源、分析方法和项目复盘。
            </p>
            <div className="hero-links">
              <Link className="button button-primary" to="/posts">
                浏览全部文章
              </Link>
              <Link className="button button-secondary" to="/about">
                关于作者
              </Link>
            </div>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>06</dt>
              <dd>篇文章</dd>
            </div>
            <div>
              <dt>05</dt>
              <dd>个研究项目</dd>
            </div>
            <div>
              <dt>3/91</dt>
              <dd>专业排名</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="container content-layout">
        <div className="content-main">
          <div className="section-title-row">
            <div>
              <p className="eyebrow">Featured</p>
              <h2>本期精选</h2>
            </div>
            <Link to="/posts">全部文章 →</Link>
          </div>
          <FeaturedPost post={featured} />

          <div className="section-title-row article-index-title">
            <div>
              <p className="eyebrow">Latest writing</p>
              <h2>最新文章</h2>
            </div>
          </div>
          <div className="post-list">
            {list.map((post) => (
              <PostListItem key={post.slug} post={post} />
            ))}
          </div>
        </div>
        <Sidebar />
      </div>
    </>
  )
}

function PostsPage() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!keyword) return posts
    return posts.filter((post) =>
      [post.title, post.excerpt, post.category, ...post.tags]
        .join(' ')
        .toLowerCase()
        .includes(keyword),
    )
  }, [query])

  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="All writing"
        title="全部文章"
        description="以项目为基础，记录问题、数据、方法和复盘。可按分类和标签继续筛选。"
      />
      <div className="search-row">
        <label className="search-box">
          <span>搜索文章</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="输入标题、分类或标签"
          />
        </label>
        <span className="result-count">{filtered.length} 篇文章</span>
      </div>
      <div className="archive-layout">
        <div className="post-list">
          {filtered.map((post) => (
            <PostListItem key={post.slug} post={post} />
          ))}
          {filtered.length === 0 && (
            <div className="empty-state">没有找到匹配的文章，请尝试其他关键词。</div>
          )}
        </div>
        <Sidebar />
      </div>
    </div>
  )
}

function CategoriesPage() {
  const { categoryName } = useParams()
  const category = categoryName ? decodeURIComponent(categoryName) : null
  const visiblePosts = category
    ? posts.filter((post) => post.category === category)
    : []

  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow={category ? 'Category archive' : 'Topics'}
        title={category || '文章分类'}
        description={
          category
            ? `共 ${visiblePosts.length} 篇文章，聚焦${category}中的实际问题与项目方法。`
            : '按研究领域浏览文章：农业供应链、产业研究、跨境运营与工作复盘。'
        }
      />

      {category ? (
        <div className="archive-layout">
          <div className="post-list">
            {visiblePosts.map((post) => (
              <PostListItem key={post.slug} post={post} />
            ))}
          </div>
          <Sidebar activeCategory={category} />
        </div>
      ) : (
        <div className="taxonomy-grid">
          {categories.map((item) => (
            <Link
              className="taxonomy-card"
              key={item.name}
              to={`/categories/${encodeURIComponent(item.name)}`}
            >
              <span>{String(item.count).padStart(2, '0')}</span>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <strong>查看文章 <ArrowIcon /></strong>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function TagsPage() {
  const { tagName } = useParams()
  const tag = tagName ? decodeURIComponent(tagName) : null
  const visiblePosts = tag ? posts.filter((post) => post.tags.includes(tag)) : []

  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow={tag ? 'Tag archive' : 'Explore'}
        title={tag ? `# ${tag}` : '文章标签'}
        description={
          tag
            ? `共 ${visiblePosts.length} 篇相关文章。`
            : '通过主题标签查找具体方法、工具、行业与研究场景。'
        }
      />

      {tag ? (
        <div className="archive-layout">
          <div className="post-list">
            {visiblePosts.map((post) => (
              <PostListItem key={post.slug} post={post} />
            ))}
          </div>
          <Sidebar activeTag={tag} />
        </div>
      ) : (
        <div className="tag-cloud">
          {tags.map((item) => (
            <Link key={item.name} to={`/tags/${encodeURIComponent(item.name)}`}>
              <span>{item.name}</span>
              <sup>{item.count}</sup>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function Comments({ postSlug }) {
  const storageKey = `zheyan-notes-comments:${postSlug}`
  const [comments, setComments] = useState([])
  const [name, setName] = useState('')
  const [body, setBody] = useState('')

  useEffect(() => {
    try {
      setComments(JSON.parse(localStorage.getItem(storageKey) || '[]'))
    } catch {
      setComments([])
    }
  }, [storageKey])

  const submitComment = (event) => {
    event.preventDefault()
    const text = body.trim()
    if (!text) return

    const next = [
      ...comments,
      {
        id: crypto.randomUUID(),
        name: name.trim() || '匿名读者',
        body: text,
        createdAt: new Date().toISOString(),
      },
    ]
    setComments(next)
    localStorage.setItem(storageKey, JSON.stringify(next))
    setName('')
    setBody('')
  }

  return (
    <section className="comments" id="comments">
      <div className="comments-heading">
        <div>
          <p className="eyebrow">Discussion</p>
          <h2>评论</h2>
        </div>
        <span>{comments.length} 条</span>
      </div>

      <form className="comment-form" onSubmit={submitComment}>
        <label>
          <span>昵称</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="如何称呼你"
          />
        </label>
        <label>
          <span>评论内容</span>
          <textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows="5"
            placeholder="写下你的问题、补充或建议"
            required
          />
        </label>
        <div className="comment-actions">
          <p>演示版评论保存在当前浏览器，不会上传至服务器。</p>
          <button className="button button-primary" type="submit">发表评论</button>
        </div>
      </form>

      <div className="comment-list">
        {comments.length === 0 ? (
          <p className="empty-comment">还没有评论，欢迎留下第一条讨论。</p>
        ) : (
          comments.map((comment) => (
            <article key={comment.id}>
              <div className="comment-avatar">{comment.name.slice(0, 1)}</div>
              <div>
                <div className="comment-author">
                  <strong>{comment.name}</strong>
                  <time>{new Date(comment.createdAt).toLocaleString('zh-CN')}</time>
                </div>
                <p>{comment.body}</p>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  )
}

function PostPage() {
  const { slug } = useParams()
  const post = getPost(slug)

  useEffect(() => {
    if (post) document.title = `${post.title} — Zheyan Notes`
    return () => {
      document.title = 'Zheyan Notes — 农业经济与供应链技术博客'
    }
  }, [post])

  if (!post) return <NotFoundPage />

  const related = posts.filter((item) => item.slug !== post.slug && item.category === post.category)
  const fallbackRelated = posts.filter((item) => item.slug !== post.slug).slice(0, 2)
  const relatedPosts = related.length ? related.slice(0, 2) : fallbackRelated

  return (
    <article className="article-page">
      <header className="article-header container">
        <nav className="breadcrumbs" aria-label="面包屑">
          <Link to="/">首页</Link>
          <span>/</span>
          <Link to={`/categories/${encodeURIComponent(post.category)}`}>{post.category}</Link>
          <span>/</span>
          <span>正文</span>
        </nav>
        <PostMeta post={post} />
        <h1>{post.title}</h1>
        <p className="article-deck">{post.intro}</p>
      </header>

      <div className="container article-cover">
        <img src={post.image} alt="" />
      </div>

      <div className="container article-layout">
        <div className="article-body">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 id={section.heading}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <div className="article-tags">
            <strong>标签：</strong>
            {post.tags.map((tag) => (
              <Link key={tag} to={`/tags/${encodeURIComponent(tag)}`}>
                {tag}
              </Link>
            ))}
          </div>

          <Comments postSlug={post.slug} />
        </div>

        <aside className="article-sidebar">
          <section className="toc">
            <p className="eyebrow">Contents</p>
            <h2>目录</h2>
            {post.sections.map((section) => (
              <button
                key={section.heading}
                type="button"
                onClick={() => document.getElementById(section.heading)?.scrollIntoView()}
              >
                {section.heading}
              </button>
            ))}
            <button
              type="button"
              onClick={() => document.getElementById('comments')?.scrollIntoView()}
            >
              评论
            </button>
          </section>

          <section className="related-posts">
            <p className="eyebrow">Read next</p>
            <h2>相关文章</h2>
            {relatedPosts.map((item) => (
              <Link key={item.slug} to={`/posts/${item.slug}`}>
                <span>{item.category}</span>
                <strong>{item.title}</strong>
              </Link>
            ))}
          </section>
        </aside>
      </div>
    </article>
  )
}

function AboutPage() {
  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="About"
        title="关于赵喆彦"
        description="云南农业大学农林经济管理本科生，参与新西兰林肯大学 3+1 联合培养项目。"
      />

      <div className="about-layout">
        <div className="about-content">
          <section>
            <h2>教育与方向</h2>
            <p>
              GPA 3.5/4.0，专业排名 3/91，IELTS 6.5。当前学习重点是农业经济、供应链管理、计量经济与跨境电子商务。
            </p>
            <div className="fact-grid">
              <div><span>学校</span><strong>云南农业大学</strong></div>
              <div><span>联合培养</span><strong>新西兰林肯大学</strong></div>
              <div><span>专业</span><strong>农林经济管理</strong></div>
              <div><span>时间</span><strong>2023—2027</strong></div>
            </div>
          </section>

          <section>
            <h2>项目与方法</h2>
            <p>
              完成通海蔬菜冷链需求预测、RCEP 云南咖啡产业研究、宣威餐饮供应链调研、
              云南鲜切花农文旅调研和泰国 Shopee 跨境项目。常用 Python、EViews、Stata 和 Excel 整理与分析数据。
            </p>
          </section>

          <section>
            <h2>实习经历</h2>
            <div className="timeline">
              <article>
                <time>2026.08—2026.09</time>
                <div>
                  <h3>唯品客（安徽）食品有限公司</h3>
                  <p>供应链采购专员 · 鼎捷 ERP、水果采购台账、预付款与月结、供应商对账。</p>
                </div>
              </article>
              <article>
                <time>2026.02</time>
                <div>
                  <h3>中国银行马鞍山市政广场支行</h3>
                  <p>堂厅综合服务岗 · 客户引导、单据复核、设备巡检与基础业务数据统计。</p>
                </div>
              </article>
              <article>
                <time>2026.01</time>
                <div>
                  <h3>安徽两江控股集团有限公司</h3>
                  <p>财务部门助理 · 会计凭证整理、附件核对与档案归档。</p>
                </div>
              </article>
            </div>
          </section>
        </div>

        <div className="about-side">
          <AuthorCard />
          <section className="skills-card">
            <p className="eyebrow">Tools</p>
            <h2>常用工具</h2>
            <div className="tag-row">
              {['Python', 'EViews', 'Stata', 'Excel', 'ERP', 'Shopee', 'Markdown', 'LaTeX'].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function ContactPage() {
  return (
    <div className="container page-shell contact-page">
      <PageIntro
        eyebrow="Contact"
        title="交流研究、实习与项目合作"
        description="如果你对文章中的数据、方法或结论有补充，欢迎直接写信。"
      />
      <div className="contact-card">
        <div>
          <span>Email</span>
          <a href="mailto:2023315622@stu.ynau.edu.cn">2023315622@stu.ynau.edu.cn</a>
        </div>
        <div>
          <span>GitHub</span>
          <a href="https://github.com/zhaozy0618" target="_blank" rel="noreferrer">
            github.com/zhaozy0618
          </a>
        </div>
        <div>
          <span>Location</span>
          <p>安徽 · 马鞍山</p>
        </div>
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="container page-shell not-found">
      <p className="eyebrow">404</p>
      <h1>页面不存在</h1>
      <p>这个地址没有对应内容，可以返回文章首页继续浏览。</p>
      <Link className="button button-primary" to="/">返回首页</Link>
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>Zheyan Notes</strong>
          <p>农业经济、供应链与数据分析的学习记录。</p>
        </div>
        <div>
          <span>站点导航</span>
          <Link to="/posts">文章</Link>
          <Link to="/categories">分类</Link>
          <Link to="/tags">标签</Link>
        </div>
        <div>
          <span>更多</span>
          <Link to="/about">关于</Link>
          <Link to="/contact">联系</Link>
          <a href="https://github.com/zhaozy0618" target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <div>
          <span>声明</span>
          <p>文章用于记录个人学习与项目过程，评论为本地演示功能。</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Zheyan Zhao</span>
        <span>Built with React + Vite</span>
      </div>
    </footer>
  )
}

function Site() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/posts/:slug" element={<PostPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:categoryName" element={<CategoriesPage />} />
          <Route path="/tags" element={<TagsPage />} />
          <Route path="/tags/:tagName" element={<TagsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Site />
    </HashRouter>
  )
}
