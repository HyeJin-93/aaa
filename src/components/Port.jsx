import React, { useEffect, useRef } from 'react'
import { gsap } from "gsap";    
import { ScrollTrigger } from "gsap/ScrollTrigger";

import port_img1 from "../assets/img/port_1.png";
import port_img2 from "../assets/img/port_2.png";
import port_img3 from "../assets/img/port_3.png";
import port_img4 from "../assets/img/port_4.png";
import port_img5 from "../assets/img/port_5.png";
import port_img6 from "../assets/img/port_6.png";

const portText=[
  {
    url:"/",
    img:port_img1,
    alt:"1차 포트폴리오 이미지",
    title:"1차 포트폴리오",
    desc:"1차 포트폴리오로 첫 번째 개인프로젝트를 진행했습니다.",
  },
  {
    url:"/",
    img:port_img2,
    alt:"2차 포트폴리오 이미지",
    title:"2차 포트폴리오",
    desc:"2차 포트폴리오로 두 번째 개인프로젝트를 진행했습니다.",
  },
  {
    url:"/",
    img:port_img3,
    alt:"3차 포트폴리오 이미지",
    title:"3차 포트폴리오",
    desc:"3차 포트폴리오로 세 번째 개인프로젝트를 진행했습니다.",
  },
  {
    url:"/",
    img:port_img4,
    alt:"4차 포트폴리오 이미지",
    title:"4차 포트폴리오",
    desc:"4차 포트폴리오로 첫 번째 팀프로젝트를 진행했습니다.",
  },
  {
    url:"/",
    img:port_img5,
    alt:"5차 포트폴리오 이미지",
    title:"5차 포트폴리오",
    desc:"5차 포트폴리오로 두 번째 팀프로젝트를 진행했습니다.",
  },
  {
    url:"/",
    img:port_img6,
    alt:"6차 포트폴리오 이미지",
    title:"6차 포트폴리오",
    desc:"6차 포트폴리오로 개인프로필 사이트를 만들었습니다. 포트폴리오는 나의 커리어를 15초간 설명하는 티저이기에 나를 잘 설명하는, 나만의 티저를 만들었습니다!",
  },
]

const Port = () => {

  const horizontalRef = useRef(null);
  const sectionsRef = useRef([]);

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);

    const horizontal=horizontalRef.current;
    const sections=sectionsRef.current;

    let scrollTween = gsap.to(sections,{
      xPercent : -120 * (sections.length - 1),
      ease: "none",
      scrollTrigger:{
        trigger: horizontal,
        start: "top 56px",
        end: "+=3000",
        pin:true,
        scrub:1,
      }
    });
    return ()=>{scrollTween.kill()}
  },[]);

  //useEffect(()=>{}) : 랜더링할 때마다 실행되는 문법
  //useEffect(()=>{},[]) : 화면에 첫 랜더링될 때 한번 실행
  //useEffect(()=>{},[value]) : 화면에 처음 랜더링될 때 한 번, 벨류값이 바뀔 때 실행

  return (
    <section id='port' ref={horizontalRef}>
      <div className="port_inner">
        <div className="port_title">
          portfolio <em>작품</em>          
        </div>
        <div className="port_wrap">

          {portText.map((port,key)=>(
            <div className={`port_item p${key+1}`} key={key} 
              ref={(el) => (sectionsRef.current[key] = el)}>
              <div className="num">0{key+1}.</div>
              <a href={port.url} target='_blank' className='img' rel="noreferrer">
                <img src={port.img} alt={port.alt} />
              </a>
              <h3 className='title'>{port.title}</h3>
              <p className='desc'>{port.desc}</p>
              <a href={port.url} target='_blank' className='site' rel="noreferrer">사이트보기</a>
            </div>
          ))}
          
        </div>
      </div>
    </section>
  )
}

export default Port