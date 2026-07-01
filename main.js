let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('.nav-link');
let logo = document.querySelector('.logo');


links.forEach((link) => {
    link.addEventListener('mouseenter', () => {
        if (window.scrollY > 0) {
            
            link.classList.remove('text-s');
            link.classList.add('text-p');
        } else {
            
            link.classList.remove('text-p');
            link.classList.add('text-a'); 
        }
    });

    link.addEventListener('mouseleave', () => {
        if (window.scrollY > 0) {
            link.classList.remove('text-p');
            link.classList.add('text-s');
        } else {
            link.classList.remove('text-a');
            link.classList.add('text-p');
        }
    });
});


window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        navbar.classList.replace('bg-s', 'bg-a');
        logo.src = "http://127.0.0.1:5500/media/glassesblack.png";
        
        links.forEach((link) => {
            link.classList.remove('text-p', 'text-a');
            link.classList.add('text-s');
        });
    } else {
        navbar.classList.replace('bg-a', 'bg-s');
        logo.src = "http://127.0.0.1:5500/media/glassesOrange.png";
        
        links.forEach((link) => {
            link.classList.remove('text-s', 'text-a');
            link.classList.add('text-p');
        });
    }
});


let productsCounter = document.querySelector("#productsCounter")
let vendorsCounter = document.querySelector("#vendorsCounter")
let usersCounter = document.querySelector("#usersCounter")





function createInterval(finalNumber, element, speed ){
    let counter = 0
    
    let interval = setInterval(() => {
        if(counter < finalNumber){
            counter++
            element.innerHTML = counter
        }   else {
            clearInterval(interval)
        }
    }, speed);
}



let isEntered = false 


let observer = new IntersectionObserver((entries)=>{
    entries.forEach( (entry)=>{
        if(entry.isIntersecting == true && isEntered == false){
            createInterval(500, productsCounter, 20)
            createInterval(200, vendorsCounter, 30)
            createInterval(700, usersCounter, 10)
            isEntered = true
        }
    } )
})


observer.observe(productsCounter)