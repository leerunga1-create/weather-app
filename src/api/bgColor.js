
import img2 from '../assets/seoul.png'
import img1 from '../assets/tokyo.png'
import img3 from '../assets/busan.png'
import img4 from '../assets/jeju.png'
import img5 from '../assets/newwork.png'

const bgImage = (img) => `url(${img}) center/cover no-repeat`

export const getBackgroundByCity = (cityName) => {
    console.log('실제 이름:',cityName)

    switch (cityName.toLowerCase()) {

        case 'seoul':
        case '서울':
            return bgImage(img2)

        case 'busan':
        case '부산광역시':
            return bgImage(img3)

        case 'jeju':
        case '제주시':
            return bgImage(img4)

        case 'tokyo':
        case '도쿄도':

            return bgImage(img1)

        case 'new york':
        case '뉴욕':
            return bgImage(img5)

        default:
            return 'linear-gradient(135deg, #98b8ff 0%, #60a5fa 100%)'
    }
}