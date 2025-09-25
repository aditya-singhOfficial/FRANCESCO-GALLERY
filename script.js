var tl = gsap.timeline();

tl.from("nav h3", {
    y: -50,
    opacity: 0,
    duration: 0.6,
    stagger: 0.24
})

tl.from("#center h1",{
    x:-1500,
    opacity:0,
    duration:0.74,
    stagger:0.47
})

tl.from("#center img" ,{
    opacity:0,
    rotate:35,
    duration:0.8,
    stagger:0.7
})

tl.from("footer h3",{
    y:10,
    opacity:0,
    duration:0.6,
    stagger:0.44
})