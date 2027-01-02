/* ============================================================
   솔직한쩡 여행·호캉스 번호 검색 페이지 — 데이터
   ------------------------------------------------------------
   ▶ 새 번호(예: 20번, 21번) 추가하는 방법 (10초)
     1) 아래 items 배열 맨 끝에 마지막 항목과 같은 모양의 객체 하나를 붙여넣습니다.
     2) no 를 다음 번호로 바꿉니다 (예: 20).
     3) 이미지는 trip/assets/20.jpg 로 넣고 image: "assets/20.jpg" 로 적습니다.
     4) type: "hotel"(숙소) 이면 region: "서울" | "경기·인천" | "강원" 중 하나를 꼭 넣습니다.
        type: "item"(필수템·장비) 이면 region 은 넣지 않습니다.
     5) partner.url 에 새 제휴 링크를 넣으면 카드·모달·검색이 자동으로 반영됩니다.
        · 호텔: platform "trip"  → 버튼이 "트립닷컴에서 최저가 보기" (오렌지)
        · 아이템: platform "coupang" → 버튼이 "쿠팡에서 보기" (딥그린)
     6) blog / youtube 는 해당 후기 글이나 영상이 있으면 url·title·exact:true,
        아직 없으면 url 에 채널 홈 주소를 넣고 exact:false 로 둡니다.
   ============================================================ */

window.TRIP_DATA = {
  updated: "2027-01-02",
  channel: {
    youtube: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1",
    blog: "https://blog.naver.com/nomad_jjung",
    email: "nomad_jjung@naver.com"
  },
  items: [
    /* ───────────── 1~10 · 국내 호캉스 (트립닷컴) ───────────── */
    {
      no: 1,
      type: "hotel",
      region: "서울",
      title: "서울 앰배서더 풀만",
      tags: ["5성급", "이그제큐티브", "수영장"],
      keywords: ["앰배서더", "풀만", "ambassador", "pullman", "서울호텔", "호캉스"],
      image: "assets/01.jpg",
      mapQuery: "앰배서더 서울 풀만",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/VMR4TjbkPX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224357337349",
        title: "서울 호텔 추천｜앰배서더 서울 풀만 이그제큐티브 후기, 디너·조식·해피아워, 수영장까지 완벽한 5성급 호캉스",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/watch?v=WYOGouR3ekw",
        title: "🏨 서울 5성급 호텔 이 가격에? 디너·조식·해피아워까지! 앰배서더 서울 풀만 호캉스 후기",
        exact: true
      }
    },
    {
      no: 2,
      type: "hotel",
      region: "경기·인천",
      title: "평택 코트야드 메리어트",
      tags: ["수영장", "조식", "룸서비스"],
      keywords: ["코트야드", "메리어트", "평택", "courtyard", "marriott", "경기호텔"],
      image: "assets/02.jpg",
      mapQuery: "코트야드 바이 메리어트 평택",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/s0cVB70KQX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224394305327",
        title: "호텔 후기 | 코트야드 바이 메리어트 평택 호캉스 룸서비스·조식·수영장까지 (내돈내산)",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/watch?v=MLgKNiyewHc",
        title: "🏨 1박 42만원 평택 호텔 메리어트, 과연 값어치 할까?｜수영장부터 조식·룸서비스까지",
        exact: true
      }
    },
    {
      no: 3,
      type: "hotel",
      region: "강원",
      title: "양양 쏠비치",
      tags: ["가족여행", "해변", "워터파크"],
      keywords: ["쏠비치", "양양", "solbeach", "리조트", "강원호텔"],
      image: "assets/03.jpg",
      mapQuery: "쏠비치 양양",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/FGL9Cj5KQX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224350429164",
        title: "양양 쏠비치 리조트 후기｜가족여행 추천! 해변·워터파크·부대시설까지 총정리",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/shorts/vBni1aGAhLc",
        title: "🌊 양양 숙소 고민이라면? (쇼츠)",
        exact: true
      }
    },
    {
      no: 4,
      type: "hotel",
      region: "강원",
      title: "강릉 신라 모노그램",
      tags: ["오션뷰", "레지던스", "다이닝"],
      keywords: ["신라모노그램", "모노그램", "신라", "강릉", "shilla", "monogram", "강원호텔"],
      image: "assets/04.jpg",
      mapQuery: "신라 모노그램 강릉",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/c9TsSs4KQX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224321161439",
        title: "강릉 신라 모노그램 레지던스 숙박 후기｜동해 오션뷰와 갓포 츠키요와까지 만족했던 호캉스 1박",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/shorts/EIwAnu24o7Y",
        title: "🏨 신라 모노그램 강릉 후기 #노마드쩡 (쇼츠)",
        exact: true
      }
    },
    {
      no: 5,
      type: "hotel",
      region: "강원",
      title: "강릉 세인트존스 호텔",
      tags: ["인피니티풀", "조식", "애견 동반"],
      keywords: ["세인트존스", "성요한", "강릉", "stjohns", "st johns", "강원호텔"],
      image: "assets/05.jpg",
      mapQuery: "세인트존스 호텔 강릉",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/o0jXuP1KQX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224340724543",
        title: "강릉 세인트존스호텔 솔직 후기 | 인피니티풀+조식+주차+발렛+애견 동반 총정리",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/watch?v=pOx4CgRgqCA",
        title: "🏨 강릉 세인트존스호텔 | 예약했다면 이건 알고 가세요 👀 객실·수영장·주차 총정리",
        exact: true
      }
    },
    {
      no: 6,
      type: "hotel",
      region: "서울",
      title: "서울 라마다 신도림 호텔",
      tags: ["조식 맛집", "무료주차", "신도림"],
      keywords: ["라마다", "신도림", "ramada", "서울호텔", "호캉스"],
      image: "assets/06.jpg",
      mapQuery: "라마다 서울 신도림 호텔",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/G9rYVv3KQX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224347428095",
        title: "라마다 서울 신도림 호텔 후기｜조식 맛집 인정! 무료주차·룸컨디션·주변 맛집까지 총정리",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/shorts/fccbiodxbMI",
        title: "🍽️ 이 호텔은 조식 꼭 추가하세요 (쇼츠)",
        exact: true
      }
    },
    {
      no: 7,
      type: "hotel",
      region: "서울",
      title: "서울 노보텔 앰배서더 동대문",
      tags: ["서울 도심", "동대문", "호텔&레지던스"],
      keywords: ["노보텔", "동대문", "novotel", "서울호텔", "호캉스"],
      image: "assets/07.jpg",
      mapQuery: "노보텔 앰배서더 서울 동대문",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/WD8vtJ2KQX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung",
        title: "",
        exact: false
      },
      youtube: {
        url: "https://www.youtube.com/watch?v=oojrXV7FyMU",
        title: "🏨 서울 도심 1박 2일 호캉스, 34만 원의 가치가 있을까?",
        exact: true
      }
    },
    {
      no: 8,
      type: "hotel",
      region: "강원",
      title: "속초 카시아",
      tags: ["오션뷰", "수영장", "조식"],
      keywords: ["카시아", "속초", "cassia", "강원호텔", "호캉스"],
      image: "assets/08.jpg",
      mapQuery: "카시아 속초",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/8vhRDkckPX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224399703972",
        title: "카시아 속초 호텔 직접 가봤더니｜오션뷰 객실부터 수영장·조식까지 내돈내산 1박2일 후기",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/watch?v=6BIRDuydZ4I",
        title: "🏨 카시아 속초 직접 묵어봤습니다🌊 오션뷰 객실부터 53m 수영장까지｜내돈내산 1박2일 솔직후기",
        exact: true
      }
    },
    {
      no: 9,
      type: "hotel",
      region: "강원",
      title: "강릉 스카이베이 호텔",
      tags: ["가성비", "수영장", "조식"],
      keywords: ["스카이베이", "경포", "강릉", "skybay", "강원호텔", "호캉스"],
      image: "assets/09.jpg",
      mapQuery: "스카이베이 경포 호텔",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/mUz55WdkPX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224370150298",
        title: "강릉 스카이베이 경포호텔 솔직후기｜조식 미드나잇풀 수영장 주차까지 1박2일",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/watch?v=YOyhfwTnBLs",
        title: "🏨 강릉 스카이베이 호텔 이건 꼭 알고가세요",
        exact: true
      }
    },
    {
      no: 10,
      type: "hotel",
      region: "경기·인천",
      title: "영종도 네스트호텔",
      tags: ["온수풀", "조식·룸서비스", "영종도"],
      keywords: ["네스트", "네스트호텔", "영종도", "인천", "nest", "인천호텔"],
      image: "assets/10.jpg",
      mapQuery: "네스트호텔 인천",
      partner: {
        platform: "trip",
        name: "트립닷컴",
        cta: "트립닷컴에서 최저가 보기",
        sub: "가격 및 예약 정보 확인",
        url: "https://www.trip.com/t/p8iRnYBkPX2"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224502613368",
        title: "인천 네스트호텔 온수풀 조식까지 룸서비스까지! 두 번 방문한 서울 근교 호캉스 내돈내산 후기",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/watch?v=f2fzghGYtKI",
        title: "🏨 호캉스 32만원에 이게 다 포함?! 두 번이나 방문한 영종도 네스트호텔 | 온수풀·조식·미니바 솔직 후기",
        exact: true
      }
    },

    /* ───────────── 11~19 · 호캉스·와인 필수템 (쿠팡파트너스) ───────────── */
    {
      no: 11,
      type: "item",
      title: "휴대용 와인잔 · 2P+전용 캐리어",
      tags: ["2P+캐리어", "호캉스·캠핑"],
      keywords: ["와인잔", "휴대용와인잔", "플라스틱와인잔", "캠핑", "피크닉", "캐리어"],
      image: "assets/11.jpg",
      price: 18000,
      originalPrice: 26000,
      partner: {
        platform: "coupang",
        name: "쿠팡",
        cta: "쿠팡에서 보기",
        sub: "가격 및 후기 확인",
        url: "https://link.coupang.com/a/jaTmbR1yfc"
      },
      blog: {
        url: "https://blog.naver.com/nomad_jjung/224372018356",
        title: "여름 바다 해변 와인 추천｜칠링해서 가져가면 실패 없는 샴페인 3가지",
        exact: true
      },
      youtube: {
        url: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1",
        title: "",
        exact: false
      }
    },
    {
      no: 12,
      type: "item",
      title: "휴대용 와인잔 보관가방 · 슈피겔라우 캐링백",
      tags: ["실제 사용 중", "와인잔 보관"],
      keywords: ["와인잔", "보관가방", "캐링백", "슈피겔라우", "와인가방"],
      image: "assets/12.jpg",
      price: 58000,
      partner: {
        platform: "coupang",
        name: "쿠팡",
        cta: "쿠팡에서 보기",
        sub: "가격 및 후기 확인",
        url: "https://link.coupang.com/a/jaRFxtz2IK"
      },
      blog: { url: "https://blog.naver.com/nomad_jjung", title: "", exact: false },
      youtube: { url: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1", title: "", exact: false }
    },
    {
      no: 13,
      type: "item",
      title: "휴대용 샴페인잔 · 바이굿즈 PC 210ml 2P",
      tags: ["PC 소재", "210ml 2P"],
      keywords: ["와인잔", "샴페인잔", "휴대용", "바이굿즈", "pc"],
      image: "assets/13.jpg",
      price: 8800,
      partner: {
        platform: "coupang",
        name: "쿠팡",
        cta: "쿠팡에서 보기",
        sub: "가격 및 후기 확인",
        url: "https://link.coupang.com/a/jaRNdZcgCG"
      },
      blog: { url: "https://blog.naver.com/nomad_jjung", title: "", exact: false },
      youtube: { url: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1", title: "", exact: false }
    },
    {
      no: 14,
      type: "item",
      title: "루미낙 샴페인잔 · 160ml 2개",
      tags: ["160ml", "2개"],
      keywords: ["와인잔", "샴페인잔", "루미낙", "유리잔"],
      image: "assets/14.jpg",
      price: 8090,
      originalPrice: 11500,
      partner: {
        platform: "coupang",
        name: "쿠팡",
        cta: "쿠팡에서 보기",
        sub: "가격 및 후기 확인",
        url: "https://link.coupang.com/a/jaRJivYeyG"
      },
      blog: { url: "https://blog.naver.com/nomad_jjung", title: "", exact: false },
      youtube: { url: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1", title: "", exact: false }
    },
    {
      no: 15,
      type: "item",
      title: "루미낙 쏘 와인잔 · 580ml 2개",
      tags: ["580ml", "2개"],
      keywords: ["와인잔", "루미낙", "유리잔", "레드와인잔"],
      image: "assets/15.jpg",
      price: 9400,
      originalPrice: 14500,
      partner: {
        platform: "coupang",
        name: "쿠팡",
        cta: "쿠팡에서 보기",
        sub: "가격 및 후기 확인",
        url: "https://link.coupang.com/a/jaRIustrJ6"
      },
      blog: { url: "https://blog.naver.com/nomad_jjung", title: "", exact: false },
      youtube: { url: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1", title: "", exact: false }
    },
    {
      no: 16,
      type: "item",
      title: "와인 칠링백 · 전동 오프너",
      tags: ["칠링백+오프너", "호캉스 필수"],
      keywords: ["와인", "칠링백", "오프너", "전동오프너", "보냉", "샴페인"],
      image: "assets/16.jpg",
      price: 7900,
      partner: {
        platform: "coupang",
        name: "쿠팡",
        cta: "쿠팡에서 보기",
        sub: "가격 및 후기 확인",
        url: "https://link.coupang.com/a/jaRGEfkHxQ"
      },
      blog: { url: "https://blog.naver.com/nomad_jjung", title: "", exact: false },
      youtube: { url: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1", title: "", exact: false }
    },
    {
      no: 17,
      type: "item",
      title: "여행 파우치 · 수영복·방수팩 모음",
      tags: ["여행 파우치", "수영복·방수팩"],
      keywords: ["파우치", "수영복", "방수팩", "여행", "호캉스"],
      image: "assets/17.jpg",
      price: 8900,
      originalPrice: 12800,
      partner: {
        platform: "coupang",
        name: "쿠팡",
        cta: "쿠팡에서 보기",
        sub: "가격 및 후기 확인",
        url: "https://link.coupang.com/a/jaRHxF9Rf2"
      },
      blog: { url: "https://blog.naver.com/nomad_jjung", title: "", exact: false },
      youtube: { url: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1", title: "", exact: false }
    },
    {
      no: 18,
      type: "item",
      title: "유튜브 촬영템 · DJI 오즈모 포켓 3 크리에이터 콤보",
      tags: ["크리에이터 콤보", "유튜브 촬영템"],
      keywords: ["오즈모", "포켓3", "포켓 3", "dji", "촬영", "카메라", "유튜브", "장비"],
      image: "assets/18.jpg",
      price: 567500,
      originalPrice: 1172900,
      partner: {
        platform: "coupang",
        name: "쿠팡",
        cta: "쿠팡에서 보기",
        sub: "가격 및 후기 확인",
        url: "https://link.coupang.com/a/ja2cCffyb6"
      },
      blog: { url: "https://blog.naver.com/nomad_jjung", title: "", exact: false },
      youtube: { url: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1", title: "", exact: false }
    },
    {
      no: 19,
      type: "item",
      title: "유튜브 촬영 마이크 · DJI 무선 Mic Mini",
      tags: ["핸드폰용", "무선 마이크"],
      keywords: ["마이크", "mic", "mini", "dji", "무선마이크", "촬영", "유튜브", "장비"],
      image: "assets/19.jpg",
      price: 68400,
      partner: {
        platform: "coupang",
        name: "쿠팡",
        cta: "쿠팡에서 보기",
        sub: "가격 및 후기 확인",
        url: "https://link.coupang.com/a/jaVHVaR6s0"
      },
      blog: { url: "https://blog.naver.com/nomad_jjung", title: "", exact: false },
      youtube: { url: "https://www.youtube.com/@%EC%86%94%EC%A7%81%ED%95%9C%EC%A9%A1", title: "", exact: false }
    }
  ]
};
