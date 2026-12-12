require('dotenv').config()

const queries = () => {
    const fecha = new Date()
    const TodaysDate = `${fecha.getFullYear()}-${fecha.getMonth() + 1 > 9 ? fecha.getMonth() + 1 : `0${fecha.getMonth() + 1}`}-${fecha.getDate() > 9 ? fecha.getDate() : `0${fecha.getDate()}`}`;
    //LIC
    const licenciatura = `${process.env.LIC_PT1}"${TodaysDate}"${process.env.LIC_PT2}"${TodaysDate}"${process.env.LIC_PT3}"${TodaysDate}"${process.env.LIC_PT4}"${TodaysDate}"${process.env.LIC_PT5}`
    //POS
    const posgrado = `${process.env.POS_PT1}"${TodaysDate}"${process.env.POS_PT2}"${TodaysDate}"${process.env.POS_PT3}"${TodaysDate}"${process.env.POS_PT4}"${TodaysDate}"${process.env.POS_PT5}`
  
    const threadsConnnected = process.env.THREADS 

    return { licenciatura, posgrado, threadsConnnected }
}

module.exports = queries