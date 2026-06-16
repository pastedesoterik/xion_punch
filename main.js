let tears = 0;
let punch_num = 0;
let punch_power = 1;
let punch_power_level = 1;
let power_upgrade_price = 50;
let critical_chance = 0;
let critical_chance_price = 500;
let party_click_upgrade_price = 1000;
let party_click_current = 0;
let party_click = 200;
let party_multiple = 2.0;
let party_multiple_upgrade_price = 2009;
let is_party = false;

let punch_timer = null;

const punch_sprite = new Image();
punch_sprite.src = "sprite/xion_punch.gif"; 

const idle_sprite = new Image();
idle_sprite.src = "sprite/xion_idle.gif"; 

document.getElementById("tears").innerHTML = tears;
document.getElementById("punch_num").innerHTML = punch_num;
document.getElementById("punch_power").innerHTML = punch_power;
document.getElementById("power_upgrade_price").innerHTML = "비용: " + power_upgrade_price + " 눈물";
document.getElementById("critical_chance").innerHTML = critical_chance;
document.getElementById("critical_chance_price").innerHTML = "비용: " + critical_chance_price + " 눈물";
document.getElementById("party_click_stat").innerHTML = party_click_current + " / " + party_click;
document.getElementById("party_click_upgrade_price").innerHTML = "비용: " + party_click_upgrade_price + " 눈물";
document.getElementById("party_multiple").innerHTML = party_multiple;
document.getElementById("party_multiple_upgrade_price").innerHTML = "비용: " + party_multiple_upgrade_price + " 눈물";

const power_upgrade = document.getElementById("power_upgrade")
power_upgrade.addEventListener("click", e=>{
    if (tears >= power_upgrade_price)
    {
        tears -= power_upgrade_price
        document.getElementById("tears").innerHTML = tears;

        punch_power += punch_power_level;
        punch_power_level += 1
        document.getElementById("punch_power").innerHTML = punch_power;

        power_upgrade_price = Math.floor(power_upgrade_price * 1.3);
        document.getElementById("power_upgrade_price").innerHTML = "비용: " + power_upgrade_price + " 눈물";
    }
})

const critical_upgrade = document.getElementById("critical_upgrade")
critical_upgrade.addEventListener("click", e=>{
    if(critical_chance >= 30)
    {
        alert("이미 최대치");
        return;
    }
        

    if(tears >= critical_chance_price)
    {
        tears -= critical_chance_price;
        critical_chance += 1;
        document.getElementById("tears").innerHTML = tears;
        document.getElementById("critical_chance").innerHTML = critical_chance;

        critical_chance_price = Math.floor(critical_chance_price * 1.75);
        document.getElementById("critical_chance_price").innerHTML = "비용: " + critical_chance_price + " 눈물";

        let temp = critical_chance;
        if(temp + 1 >= 31)
            document.getElementById("critical_chance_price").innerHTML = "최대";
    }
})

const party_click_upgrade = document.getElementById("party_click_upgrade")
party_click_upgrade.addEventListener("click", e=>{
    if(party_click == 50)
    {
        alert("이미 최대치");
        return;
    }    

    if(tears >= party_click_upgrade_price)
    {
        tears -= party_click_upgrade_price
        party_click -= 10;

        document.getElementById("tears").innerHTML = tears;
        document.getElementById("party_click_stat").innerHTML = party_click_current + " / " + party_click;

        party_click_upgrade_price = Math.floor(party_click_upgrade_price * 1.75);
        document.getElementById("party_click_upgrade_price").innerHTML = "비용: " + party_click_upgrade_price + "눈물";
        
        let temp = party_click;
        if(temp - 10 == 40)
            document.getElementById("party_click_upgrade_price").innerHTML = "최대";
    }
})

const party_multiple_upgrade = document.getElementById("party_multiple_upgrade")
party_multiple_upgrade.addEventListener("click", e=>{
    //소숫점은 == 비교 좆같기때문에
    if(party_multiple >= 9.99999)
    {
        alert("이미 최대치");
        return;
    }

    if(tears >= party_multiple_upgrade_price)
    {
        tears -= party_multiple_upgrade_price
        party_multiple += 0.25;

        document.getElementById("tears").innerHTML = tears;
        document.getElementById("party_multiple").innerHTML = party_multiple;

        party_multiple_upgrade_price = Math.floor(party_multiple_upgrade_price * 1.75);
        document.getElementById("party_multiple_upgrade_price").innerHTML = "비용: " + party_multiple_upgrade_price + " 눈물";

        let temp = party_multiple;
        if(temp + 0.25 >= 10.1)
            document.getElementById("party_multiple_upgrade_price").innerHTML = "최대";
    }
})

//클릭 이벤트
const punch = document.querySelector(".hitbox")
punch.addEventListener("click", e=>{
    let add_tears = 0;
    if(Math.floor(Math.random() * 100) < critical_chance)
    {
        add_tears = punch_power * 3;
        const hit_crit = new Audio("sound/hit_crit.mp3");
        hit_crit.play();
    }      
    else
    {
        add_tears = punch_power;
        const hit = new Audio("sound/hit.mp3");
        hit.play();
    }

    //피버라면 party_multiple 만큼 배
    if(is_party)
        add_tears = Math.floor(party_multiple * add_tears);

    tears += add_tears;
    document.getElementById("tears").innerHTML = tears;

    punch_num += 1;
    document.getElementById("punch_num").innerHTML = punch_num;
 
    if(!is_party)
    {
        party_click_current += 1;
        document.getElementById("party_click_stat").innerHTML = party_click_current + " / " + party_click;
    }

    //피버타임
    if(party_click_current >= party_click)
    {
        is_party = true;
        document.getElementById("party_click_stat").innerHTML = "존나 패라.";
        document.getElementById("punch_power").innerHTML = Math.floor(party_multiple * punch_power) + " - 존나팰시간(X" + party_multiple + ")";

        setTimeout(() => {
            is_party = false;
            document.getElementById("party_click_stat").innerHTML = party_click_current + " / " + party_click;
            document.getElementById("punch_power").innerHTML = punch_power;
        }, 10000);
        party_click_current = 0;
        document.getElementById("party_click_current").innerHTML = party_click_current;
    }
        
    if (punch_timer)
        clearTimeout(punch_timer);

    const xion_sprite = document.getElementById("xion");

    xion_sprite.classList.add("punching");
    xion_sprite.src = "sprite/xion_punch.gif";

    punch_timer = setTimeout(() => {
        xion_sprite.classList.remove("punching");
        xion_sprite.src = "sprite/xion_idle.gif";
        punch_timer = null;
    }, 1000);
})