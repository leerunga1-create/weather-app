export const getOutfit = (temp)=>{
    if(temp>=28) return '반팔/나시,긴/반바지'
    if(temp>=23) return '긴팔/반팔 긴/반바지'
    if(temp>=17) return '긴팔,긴바지'
    if(temp>=12) return '얇은 겉옷/긴팔,긴/반바지'
    if(temp>=5) return '겉옷,긴바지'
    return '패딩 목도리 필수'
}