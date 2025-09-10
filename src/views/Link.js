// import React from 'react'

const Link = () => {
  return (
    document.querySelectorAll('a[href^="#"]').forEach((el)=>{
      el.addEventListener("click",function(e){
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if(targetElement){
          targetElement.scrollIntoView({behavior:"smooth"})
        }
      });
    })
  )
};

export default Link

//a[href^="#"] : a태그 중에서 속성 값이 href 다음에 "=#"으로 시작하는 값을 가져오는 명령어
//el. : a[href^="#"] 각 하나하나 선택