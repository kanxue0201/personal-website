import Link from 'next/link';
import SharedPreview from './SharedPreview';

function WorkCard({ project, compact }) {
  return (
    <Link className="card-project" href={`/work/${project.slug}`}>
      <div className="card-project__body">
        <p className="eyebrow">
          {project.order} · {project.kicker}
        </p>
        <h2 className="card-project__title t-title">{project.title}</h2>
        {compact ? (
          <p className="t-body">{project.subtitle}</p>
        ) : (
          <>
            <p className="t-body">{project.summary}</p>
            <p className="t-small">{project.role}</p>
          </>
        )}
        <span className="card-project__more">
          {compact ? '查看' : '完整复盘'}
          <span className="btn__arrow" aria-hidden="true">
            →
          </span>
        </span>
      </div>

      <SharedPreview slug={project.slug} variant={project.preview} beat={project.cardBeat || 0} />
    </Link>
  );
}

/** 项目索引：卡片点开走拦截路由，卡片本身就是转场起点。compact 用于首页速览。 */
export default function WorkGrid({ projects, compact = false }) {
  return (
    <div className="cards">
      {projects.map((project) => (
        <WorkCard key={project.slug} project={project} compact={compact} />
      ))}
    </div>
  );
}
