export const fadeUp = {
    hidden: {
        opacity: 0,
        y: 60
    },

    show: {
        opacity: 1,
        y: 0,

        transition: {
            duration: .7,
            ease: "easeOut"
        }
    }
}

export const fadeLeft = {

    hidden:{
        opacity:0,
        x:-80
    },

    show:{
        opacity:1,
        x:0,

        transition:{
            duration:.7
        }
    }

}

export const fadeRight = {

    hidden:{
        opacity:0,
        x:80
    },

    show:{
        opacity:1,
        x:0,

        transition:{
            duration:.7
        }
    }

}