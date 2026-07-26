window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 40){

        navbar.style.background = "rgba(5,8,22,.92)";
        navbar.style.boxShadow = "0 8px 30px rgba(0,0,0,.35)";

    }

    else{

        navbar.style.background = "rgba(8,12,25,.72)";
        navbar.style.boxShadow = "none";

    }

});

// ================= Counter Animation =================

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target/120;

            const update = ()=>{

                count += speed;

                if(count < target){

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(update);

                }

                else{

                    if(target===50000){

                        counter.innerText="50K+";

                    }

                    else if(target===12000){

                        counter.innerText="12K+";

                    }

                    else if(target===150){

                        counter.innerText="150+";

                    }

                    else{

                        counter.innerText="99%";

                    }

                }

            };

            update();

            observer.unobserve(counter);

        }

    });

});

counters.forEach(counter=>observer.observe(counter));