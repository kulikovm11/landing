import { animate, press, inView} from "https://cdn.jsdelivr.net/npm/motion@latest/+esm"


const popup = document.getElementById("popup");
const closeBtn = document.querySelector(".popup_close");
const month = document.querySelector(".t_month");
const quarter = document.querySelector(".t_quarter");
const save_up_msg = document.querySelector('.save_up')

//////buttons///////
const toggle = document.getElementById("toggleBtn");
const send_btn = document.querySelector('.send_button')
const learnMoreBtn = document.querySelector(".learn_more_btn");
const download_btn = document.querySelector(".download_button");
const sign_up = document.querySelector(".sign_up");
const buy_buttons = document.querySelectorAll('.buy_button')
//////buttons///////

//////circles///////
const orange = document.querySelector('.orange')
const green = document.querySelector('.green')
const green_d = document.querySelector('.green_d')
const green_p = document.querySelector('.green_p')
const orange_p = document.querySelector('.orange_p')
//////circles///////


const form = document.querySelector('.email_form');
const mail_input = document.querySelector('.mail_inp');

const p_title = document.getElementById('pop_up_title')
const p_text = document.getElementById('pop_up_text')



//////nav///////
const navigation = document.querySelectorAll('li');


const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");


let overlay = document.createElement("div");
overlay.classList.add("nav-overlay");
document.body.appendChild(overlay);

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("active");
  overlay.classList.toggle("active");
});


document.querySelectorAll(".nav li").forEach((item) => {
  item.addEventListener("click", () => closeMenu());
});


overlay.addEventListener("click", () => closeMenu());

function closeMenu() {
  burger.classList.remove("active");
  nav.classList.remove("active");
  overlay.classList.remove("active");
}








const targets = {
  feature: document.querySelector('.feature'),
  download: document.querySelector('.download'),
  pricing: document.querySelector('.price_plan'),
};

navigation.forEach((el) => {
  const target = targets[el.id];

  if (!target) return;

  el.addEventListener('click', () => {
    target.scrollIntoView({ behavior: "smooth" });
  });
});
//////nav///////


form.addEventListener('submit', (e) => { 
    e.preventDefault();

   

    let value = mail_input.value;
    console.log(value);

    if(value){
      popup.style.display = "flex";
      p_title.innerText = 'Success'
      p_text.innerText = `${value} was sent`
    }else{
       popup.style.display = "flex";
       p_title.innerText = 'Error'
       p_text.innerText = 'Please, enter email'
    }
    
    
     

    form.reset();
});



function animate_buttons (btn_class){
  press(btn_class, (btn)=>{
  animate(btn, { scale: 0.8 }, { type: "spring", stiffness: 1000 })
  return () => 
    animate(btn, { scale: 1 }, { type: "spring", stiffness: 500 })
})
}

buy_buttons.forEach((btn) => {

  animate_buttons(btn);

  btn.addEventListener("click", () => {
    buy_buttons.forEach((b) => {
      b.classList.remove("buy_button_active");
      b.classList.add("buy_button");
    });
    btn.classList.add("buy_button_active");
    btn.classList.remove("buy_button");
  });
});

animate_buttons(send_btn)
animate_buttons(learnMoreBtn)
animate_buttons(download_btn)
animate_buttons(sign_up)

toggle.addEventListener("click", () => {
  toggle.classList.toggle("active");

  const isQuarter = toggle.classList.contains("active");

  month.classList.toggle("active", !isQuarter);
  quarter.classList.toggle("active", isQuarter);

  console.log(isQuarter ? "Quarter" : "Month");

  if (isQuarter) {
    count_130.innerText = '$234'
  }else{
    count_130.innerText = '$130'
  }

   if (isQuarter) {
    count_210.innerText = '$378'
  }else{
    count_210.innerText = '$210'
  }

  
  save_up_msg.classList.toggle("hidden", !isQuarter);
});


function animate_circles (circle_class){
  inView(circle_class, (s)=>{
    animate(s, { scale: 1 }, { ease: "circInOut", duration: 1 })
  })

}
animate_circles(orange)
animate_circles(green)
animate_circles(green_d)
animate_circles(green_p)
animate_circles(orange_p)

// POP UP///

learnMoreBtn.addEventListener("click", () => {
  popup.style.display = "flex";
  p_title.innerText = 'Learn more'
  p_text.innerText = 'Better ask GPT!'
});


closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});


popup.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});

// POP UP///

// ANIMATE BLOCKS//////////////////////////////
const hero_l_pt = document.querySelector('.l_pt')
const hero_r_pt = document.querySelector('.r_pt')
const clients = document.querySelector('.clients')
const features_pt = document.querySelector('.features_pt')
const ask = document.querySelector('.ask')
const discover = document.querySelector('.discover')
const download_pt = document.querySelector('.download')



    function animate_x (element, value) {
      inView(element, (el) => {
        animate(
            el,
            { opacity: 1, x: [value, 0] },
            {
                duration: 0.9,
                easing: [0.17, 0.55, 0.55, 1],
            }
        )

        
    }, { once: true })
    }

    animate_x(hero_l_pt, -100)
    animate_x(hero_r_pt, 100)
    animate_x(features_pt, -100)
    animate_x(ask, 100)
    animate_x(download_pt, 100)








 function animate_y(element) {
  inView(
    element,
    (el) => {
      animate(
        el,
        { opacity: 1, y: [100, 0] },
        {
          duration: 0.9,
          easing: [0.17, 0.55, 0.55, 1],
        }
      )
    },
    { once: true }
  )
}

    animate_y(clients)
    animate_y(discover)



    // ANIMATE BLOCKS//////////////////////////////


    const count_130 = document.getElementById('count_130')
    const count_210 = document.getElementById('count_210')

    

function animate_price(el, start, end) {
  inView(el, () => {
    animate(
      start,
      end,
      {
        duration: 2,
        ease: "circOut",
        onUpdate(latest) {
          el.innerHTML = `$${Math.round(latest)}`
        }
      }
    );
  });
}

    animate_price(count_130, 0, 130)
    animate_price(count_210, 0, 210)

