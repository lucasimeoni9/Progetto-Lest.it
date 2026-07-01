fetch("./Annunci.json").then(  (response)=> response.json() ).then( ( data )=> {


    let categoriesWrapper = document.querySelector("#categoriesWrapper");
    let cardWrapper = document.querySelector("#cardWrapper");
    
   
    // crea bottoni per categorie 
    function setCategoryFilter() {
        let categories = data.map( (annunci)=>  annunci.category  )
        let uniqueCategory = []

        categories.forEach(  ( category  )=> {
            if(!uniqueCategory.includes(category)  ){
                uniqueCategory.push(category)
            }
        } )
        uniqueCategory.forEach(   ( categoria )=>{
            let div = document.createElement('div')
            div.classList.add("form-check")
            div.innerHTML = `
                    <input class="form-check-input" type="radio" name="category" id="${categoria}">
                        <label class="form-check-label" for="${categoria}">
                                ${categoria}
                        </label>

            `
            categoriesWrapper.appendChild(div)
        })
    }
    setCategoryFilter()

    // mostra card
    function showCards(array) {
        array.sort( (a,b)=> b.price-a.price )
        cardWrapper.innerHTML='';

        array.forEach( (annuncio)=>{
            let div =document.createElement("div")
            div.classList.add("col-12", "col-md-4")
            div.innerHTML = `
            
                <div class="card mb-3 cardAnnunci" data-aos="fade-up" data-aos-duration="1500" data-aos-delay="200">
                            <img src="${annuncio.image}" class="card-img-top" alt="...">
                            <div class="card-body">
                                <h5 class="card-title">${annuncio.name}</h5>
                                <p class="card-text">${annuncio.category}</p>
                                <div class="d-flex justify-content-between">
                                    <p class="my-auto">€ ${annuncio.price}   </p>
                                    <a href="#" class="btn btn-primary">Acquista</a>
                                </div>
                                </div>
                </div>

            
            `   
            cardWrapper.appendChild(div)
        } )
    }
    showCards(data)


    // FILTRO PER CATEGORIA  
    function filterByCategory(array) {
        let checked = Array.from( radios).find( ( button )=> button.checked ) 
        let categoria = checked.id 

        if(categoria != "all"){
            let filtered = array.filter( (annuncio)=> annuncio.category == categoria  )
            return filtered
        }else{
            return array
        }

    }
    // cattura bottoni categorie
    let radios = document.querySelectorAll(".form-check-input");
    
    // evento pressione tasti categoria 
    radios.forEach( (button)=> {
        button.addEventListener( "click", ()=> {
            let filterCategory = filterByCategory(data)
            setPriceInput(filterCategory)
            priceInput.max = priceInput.value
            globalFilter()
        })
    } )
    
    // cattura input filtro prezzo
    let priceInput = document.querySelector("#priceInput");
    let priceNumber = document.querySelector("#priceNumber")
    
    // setta il prezzo da filtrare 
    function setPriceInput (array) {
        // PER PREZZO MAGGIORE
        let maxPrice = array[0].price;
        priceInput.max = maxPrice;
        priceInput.value = array[0].price;
        priceNumber.innerHTML = `€ ${maxPrice}`

        // PER PREZZO MINORE - bisogna invertire il SORT
        // let minPrice = data[0].price;
        // priceInput.max= data[0].price+1
        // priceInput.min = minPrice;
        // priceInput.value= minPrice;
        // priceNumber.innerHTML= `€ ${minPrice}`
    }
    
    
    //  EVENTO cambia numero sotto input
        priceInput.addEventListener("input", ()=>{
        priceNumber.innerHTML= `€ ${priceInput.value}`
        globalFilter()
    })

    // FILTRA PER PREZZO
    function filterByPrice (array) {
        let filtered = array.filter( (annuncio)=> +annuncio.price <= +priceInput.value)
        return filtered
    }
    
    // cattura input PAROLE
    let wordInput = document.querySelector ("#wordInput");
    
    // EVENTO INPUT PAROLE X RICERCA 
    wordInput.addEventListener("input",()=>{
        // filterByWordCategories ()
        globalFilter()
    })
    
    // FILTRO PER PAROLA NEL NAME 
    function filterByWord (array){
        let filtered = array.filter((annuncio)=> annuncio.name.toLowerCase().includes(wordInput.value.toLowerCase()))
        return filtered
    }
    // FILTRO PER PAROLA CATEGORIA
    // function filterByWordCategories () {
    //     let filteredCategoiers = data.filter((annuncio)=>annuncio.category.toLowerCase().includes(wordInput.value.toLowerCase()))
    //     showCards(filteredCategoiers)
    // }

    // FILTRO GLOBALE ( im trying bro :( )
    function globalFilter () {
        let filterCategory = filterByCategory(data);
        priceInput.max = filterCategory[0].price;
        let filterPrice = filterByPrice(filterCategory);
        let filterWord = filterByWord(filterPrice);
        showCards(filterWord)
    }
    
})
// fine fetch







// evento scroll nav bar
// CATTURE
let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('.nav-link');
let logo = document.querySelector('.logo');
// EVENTO SCROLL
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
