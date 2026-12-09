import { TIMELINE } from '../data/resume';
import './styles/Career.css';

const Career = () => {
  return (
    <div className="career-section section-container" id="journey">
      <div className="career-container">
        <p className="text-center font-mono text-xs uppercase tracking-[0.22em] text-[#c2a4ff]">
          03 / Experience &amp; Academics
        </p>
        <h2>
          My career <span>&amp;</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {TIMELINE.map((item) => (
            <div
              className="career-info-box rounded-2xl border border-[#363636]/75 bg-[#120d16]/65 p-5 sm:p-6 backdrop-blur-md transition-all duration-300 hover:border-[#c2a4ff]/55 hover:bg-[#17101d]/85 hover:shadow-[0_16px_40px_-20px_rgba(194,164,255,0.4)]"
              key={item.id}
            >
              <div className="career-info-in">
                <div className="career-role">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#c2a4ff]/35 bg-[#c2a4ff]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                      {item.type}
                    </span>
                    {item.metric && (
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                        {item.metric}
                      </span>
                    )}
                  </div>
                  <h4>{item.title}</h4>
                  <h5>
                    {item.organization}
                    {item.location ? ` · ${item.location}` : ''}
                  </h5>
                </div>
                <h3>{item.period.includes('Present') ? 'NOW' : item.period.split('–')[0].trim()}</h3>
              </div>
              <p>{item.details.join(' ')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
