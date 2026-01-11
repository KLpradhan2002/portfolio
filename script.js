let menuIcon=document.querySelector('#menu-icon')
let navLink=document.querySelector('.nav-links')

let showMenu=()=>{
    navLink.classList.toggle('active')
}


let educationInfo=document.querySelector('.education-info')
let skillsInfo=document.querySelector('.skills-info')

let ChangeToEducation=()=>{
    educationInfo.style.display="block";
    skillsInfo.style.display="none"
    
}
let ChangeToSkills=()=>{
    educationInfo.style.display="none"
    skillsInfo.style.display="block"
}

