export const getOutfit = (temp)=>{
    if(temp>=28) return '반팔,긴/반바지'
    if(temp>=23) return '맨투맨,후드티 긴/반바지'
    if(temp>=17) return '얇은 니트,긴팔, 긴/반바지'
    if(temp>=12) return '가디건/후리스/자켓,긴바지'
    if(temp>=5) return '니트,가디건,야상,긴바지'
    return '패딩 목도리 필수'
}