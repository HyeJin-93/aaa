import React from 'react'

const Footer = () => {
  return (
    <section id='footer' role='contentinfo'>
      <div className="footer_inner">
        <div className="footer_text">
          <span>Kimhyejin</span>
          <span>officehj0121@gmail.com</span>
        </div>
        <div className="footer_info">
          <div className="left">
            <div className="title">
              <a href="/">sing up</a>
            </div>
            <p className='desc'>회원가입을 하시면 댓글과 게시판 기능을 사용할 수 있습니다.</p>
          </div>
          <div className="right">
            <h3>social</h3>
            <ul>
              <li>
                <a href="/">1차 포트폴리오</a>
                <em>클릭하시면 1차 포트폴리오로 이동할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">2차 포트폴리오</a>
                <em>클릭하시면 2차 포트폴리오로 이동할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">3차 포트폴리오</a>
                <em>클릭하시면 첫번째 팀프로젝트를 확인할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">4차 포트폴리오</a>
                <em>클릭하시면 두번째 팀프로젝트를 확인할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">github</a>
                <em>클릭하시면 github로 이동하여 코딩을 다운로드 할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">GSAP</a>
                <em>클릭하시면 GSAP 웹페이지로 이동하여 설명을 확인할 수 있습니다.</em>
              </li>
              <li>
                <a href="/">REACT</a>
                <em>클릭하시면 REACT로 작성한 웹페이지로 이동할 수 있습니다.</em>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer_bottom">
          &copy; daifu<br/>
          이 사이트는 포트폴리오로 상업용으로 사용되지 않습니다.
          <br/>
          참조사이트1
          참조사이트2
          참조사이트3
        </div>
      </div>
    </section>
  )
}

export default Footer