import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const siteUrl = "https://jiggyj744-ctrl.github.io";
const brand = "Jauction 지분매입 상담센터";
const phone = "1688-0976";
const tel = "1688-0976";
const buildDate = "2026-12-23";
const assetVersion = "20260702-1";
const leadEndpoint = "https://jauction-lead-api.jiggyj.workers.dev/lead";
const verificationConfigPath = path.join(root, "tools", "search-verification.json");

const sourceHero = path.resolve(
  root,
  "..",
  "jauction-clean",
  "wordpress",
  "theme",
  "share-auction-landing",
  "assets",
  "hero-consultation.png",
);

const services = [
  {
    slug: "share-purchase",
    defaultType: "공유물 지분 매도",
    title: "공유물 지분 매입",
    short: "공유자 합의가 멈춘 지분을 매입 가능성부터 검토합니다.",
    h1: "공유물 지분을 팔고 싶다면 매입 가능성부터 확인하세요",
    desc: "아파트, 토지, 상가, 건물 등 공동명의 부동산 지분을 등기와 점유 상태 기준으로 검토해 매입 가능성과 보류 사유를 안내합니다.",
    bluf: "민법 제263조에 따라 일반 공유지분은 타 공유자 동의 없이 본인 몫만 단독 매도할 수 있습니다. 주소만 남겨 주시면 등기부 지분율, 권리 제한, 점유 현황을 대조해 매입 가능 여부를 1차 회신합니다.",
    points: [
      { title: "등기부 지분율과 공유자 구조 확인", detail: "갑구 유효 순위번호를 대조해 실제 보유 지분 분수와 합유·총유 여부를 1차로 가려냅니다." },
      { title: "점유, 임대차, 권리관계 검토", detail: "공유자 자가 거주, 제3자 임차, 전입세대 내역과 본인 지분 근저당·압류 규모를 확인합니다." },
      { title: "매입 가능 범위와 보류 사유 안내", detail: "단독 처분 가능 여부가 확인되면 매입 조건과 잔존 채무 정리 방향을 분리해 안내합니다." },
    ],
    table: {
      caption: "공유물 지분 매입 1차 확인 기준",
      headers: ["확인 영역", "주요 점검 항목", "보류·주의 기준"],
      rows: [
        ["소유 구조", "일반 공유 vs 합유·총유·신탁", "합유·총유는 단독 지분 매도 불가"],
        ["지분 채무", "근저당, 세금 압류, 가압류 금액", "매매 가능 범위 초과 시 협의 필요"],
        ["점유 현황", "실거주 공유자, 세입자, 공실 여부", "대항력 임차인·무단점유 별도 확인"],
      ],
    },
    splitEyebrow: "단독 지분 처분 원칙",
    splitTitle: "타 공유자 동의 없이도 본인 지분 매도 검토가 가능합니다",
    splitDesc: "공유물 전체 매각은 전원 동의가 필요하지만 본인 지분만의 매매계약은 단독 권리입니다. 상담 단계에서는 다른 공유자에게 연락하지 않고 공적장부 기준으로만 검토합니다.",
    faqs: [
      ["다른 공유자 동의를 받지 못했는데 제 지분만 팔 수 있나요?", "일반 공유부동산이라면 민법 제263조상 타 공유자 동의 없이 본인 지분만의 매매와 등기 이전이 가능합니다."],
      ["등기부등본이 없어도 주소만으로 접수가 되나요?", "네. 정확한 지번 또는 아파트 동·호수만 남겨 주시면 공개 등기부와 대장을 대조해 1차 검토를 진행합니다."],
      ["집에 다른 공유자가 살고 있어서 내부를 보여주기 어렵습니다.", "초기 검토 단계에서는 현장 방문이나 타 공유자 연락 없이 공적장부 및 전달해 주신 메모 기준으로 판단합니다."],
      ["본인 지분에만 근저당이 걸려 있어도 검토가 되나요?", "네. 채권최고액과 잔여 원금 수준을 확인해 매매 대금 범위에서 상환 말소가 가능한지 함께 봅니다."],
    ],
  },
  {
    slug: "share-auction",
    defaultType: "지분경매 사건 검토",
    title: "지분경매 사건자료 검토",
    short: "사건번호와 매각물건명세서를 기준으로 매입 가능 여부를 봅니다.",
    h1: "지분경매 사건은 사건번호와 명세서 확인이 먼저입니다",
    desc: "사건번호, 매각물건명세서, 현황조사서, 기일내역을 대조해 기일 전 지분 매도 가능성 및 낙찰 후 지분 인수 조건을 정리합니다.",
    bluf: "관할 법원과 타경 사건번호만 있으면 매각물건명세서, 현황조사서, 기일 진행 내역을 즉시 대조할 수 있습니다. 경매 진행 중 채무자 지분 매도와 낙찰 후 보유 지분 정리 모두 검토 대상입니다.",
    points: [
      { title: "사건자료와 지분 범위 확인", detail: "관할 법원 사건번호로 경매 대상 지분 비율, 유찰 횟수, 청구금액과 매각기일을 대조합니다." },
      { title: "낙찰 전후 권리 인수 체크", detail: "명세서 비고란의 대지권 미등기, 제시외 건물, 농취증 요건, 선순위 임차인 여부를 확인합니다." },
      { title: "우선매수·취하 여지 구분", detail: "공유자 우선매수신고 경과와 채권 변제 후 경매 취하 가능 여부를 사실관계로 안내합니다." },
    ],
    table: {
      caption: "지분경매 사건 유형별 검토 포인트",
      headers: ["상담 시점", "핵심 확인 문건", "실무 판단 내용"],
      rows: [
        ["매각기일 전", "기일내역·청구금액·등기부", "매매 대금으로 채권 정리 후 취하 가능성"],
        ["우선매수 고민", "매각물건명세서·사건기록", "1회 행사 제한 및 자금·인수 부담 비교"],
        ["낙찰·등기 완료 후", "촉탁등기·현황조사서", "타 공유자 협의 결렬 지분의 직접 매입 조건"],
      ],
    },
    splitEyebrow: "사건번호 비대면 조회",
    splitTitle: "법원 통지서의 사건번호 숫자만 있어도 검토를 시작합니다",
    splitDesc: "서류를 스캔하거나 발급받지 않아도 법원명과 타경 사건번호만으로 공개 경매 문건을 대조해 매입 가능 여부와 주의 사항을 정리해 드립니다.",
    faqs: [
      ["매각기일이 며칠 안 남았는데도 검토 접수가 가능한가요?", "접수 즉시 당일 법원 기록을 확인해 기일 전 처리 가능 여부와 현실적인 대안을 신속히 안내합니다."],
      ["다른 공유자 지분이 경매에 나왔는데 제 지분도 같이 팔 수 있나요?", "네. 본인 지분이 경매 대상이 아니더라도 현재 사건 경과를 반영해 보유 지분 매도 검토를 진행할 수 있습니다."],
      ["경매로 낙찰받아 등기까지 마친 지분인데 팔 수 있나요?", "촉탁등기가 완료된 보유 지분도 일반 공유지분과 동일하게 점유·공유자 구조를 확인해 매입 조건을 안내합니다."],
      ["가단·가합 같은 공유물분할 소송 사건번호도 검토가 되나요?", "가능합니다. 소송 사건번호와 물건 주소를 함께 남겨 주시면 처분금지가처분 유무부터 확인합니다."],
    ],
  },
  {
    slug: "inherited-share",
    defaultType: "상속 지분 정리",
    title: "상속 지분 정리",
    short: "상속으로 생긴 소수 지분과 가족 공동명의 문제를 검토합니다.",
    h1: "상속 지분은 오래 둘수록 등기와 공유자 구조가 복잡해집니다",
    desc: "상속등기 완료 여부, 법정상속분 단독등기, 가족 공동명의 부동산, 연락이 어려운 형제·공유자가 있는 사건의 매입 가능성을 안내합니다.",
    bluf: "상속지분 매도는 피상속인에서 상속인 명의로 등기가 완료되어야 진행할 수 있습니다. 협의분할이 안 되더라도 1인이 법정상속분 등기를 신청한 뒤 본인 지분만 단독 매도하는 경로를 검토할 수 있습니다.",
    points: [
      { title: "상속등기 완료 여부 확인", detail: "고인 명의 미등기 상태인지, 협의분할 또는 법정상속분 등기가 완료되었는지 먼저 대조합니다." },
      { title: "가족 공유자 및 실거주 점검", detail: "공동상속인 총 인원, 연락 두절 형제 유무, 현재 무상 거주 중인 가족이 있는지 확인합니다." },
      { title: "고인 채무·상속포기 주의 점검", detail: "상속세 압류나 피상속인 근저당을 확인하며, 한정승인·상속포기 진행 중에는 처분을 보류합니다." },
    ],
    table: {
      caption: "상속지분 등기 상태별 진행 기준",
      headers: ["현재 상태", "매도 가능 여부", "선행·참고 사항"],
      rows: [
        ["상속등기 완료", "즉시 지분 매입 검토 가능", "등기부상 본인 지분 비율 확인"],
        ["고인 명의(미등기)", "등기 완료 후 매도 가능", "법정상속분 1인 단독 등기 신청 가능"],
        ["한정승인·포기 중", "임의 처분 시 단순승인 위험", "법률 대리인 확인 후 진행"],
      ],
    },
    splitEyebrow: "가족 간 소송 부담 최소화",
    splitTitle: "가족을 상대로 소송을 걸기 전에 본인 지분 정리 조건부터 비교하세요",
    splitDesc: "공동상속 주택이나 토지에서 한 사람의 반대로 전체 매각이 멈췄다면, 가족 간 법원 송달 부담 없이 본인 몫만 정리하는 조건을 먼저 확인해 볼 수 있습니다.",
    faqs: [
      ["형제들이 인감을 안 줘서 아직 상속등기도 못 했는데 문의할 수 있나요?", "네. 주소지로 물건 권리관계를 먼저 1차 확인하고, 법정상속분 등기 선행 시 매입 가능한지 안내받으실 수 있습니다."],
      ["다른 형제에게 알리지 않고 제 상속지분만 상담할 수 있나요?", "1차 검토 단계에서는 신청자 본인에게만 문자로 결과를 안내하므로 다른 가족에게 연락이 가지 않습니다."],
      ["부모님 집에 형이 공짜로 살고 있는데 제 지분을 살 수 있나요?", "공유자 1인이 점유 중인 상속 주택도 권리 제한 확인 후 매입 검토 대상이 됩니다."],
      ["상속지분 매도 시 양도소득세나 주택 수 계산은 어떻게 되나요?", "공동상속 소수지분 특례 여부는 보유 주택 수와 지분율에 따라 달라지므로 계약 전 반드시 세무사 확인을 받으시기 바랍니다."],
    ],
  },
  {
    slug: "land-share",
    defaultType: "토지 지분",
    title: "토지 지분 매입",
    short: "맹지, 도로, 지목, 농취증, 개발 제한까지 토지 특성을 반영합니다.",
    h1: "토지 지분은 지분율보다 지목·도로·공법 제한이 중요합니다",
    desc: "대지·전·답·임야 지분의 맹지 여부, 현황 도로, 농지취득자격증명, 토지거래허가구역, 기획부동산 쪼개기 필터링을 기준으로 매입 가능성을 검토합니다.",
    bluf: "토지·농지·임야 공유지분은 지목과 공법 규제가 등기 자체를 좌우합니다. 농취증 발급 가능성, 실제 출입 도로(맹지 여부), 종중 총유 및 기획부동산 지분 쪼개기 여부를 먼저 걸러낸 뒤 매입 가능성을 판단합니다.",
    points: [
      { title: "지목과 농취증·산지 요건 확인", detail: "전·답은 불법 전용·분묘로 인한 농취증 발급 거절 여부를, 임야는 보전산지 등급을 확인합니다." },
      { title: "지적도상 맹지와 현황 도로 대조", detail: "지적도상 길이 없더라도 현황 농로나 국유지 구거 연결, 진입로 지분 동시 매도 여부를 봅니다." },
      { title: "기획부동산·종중 총유 제외 필터", detail: "다수인으로 잘게 쪼개진 기획부동산 지분이나 종중 총유 임야는 매입 제외 사유로 안내합니다." },
    ],
    table: {
      caption: "토지·임야 지분 1차 필터링 기준",
      headers: ["토지 유형", "필수 확인 사항", "제외·보류 가능 사유"],
      rows: [
        ["전·답·과수원", "농지취득자격증명 발급 가능성", "무단 창고·콘크리트 포장·묘지 등"],
        ["임야·선산", "개인 공유 vs 종중 총유 구분", "종중 명의신탁 총유·분묘 다수 산재"],
        ["맹지·도로", "현황 도로 및 진입로 필지 보유 여부", "사방이 타인 사유지인 극단적 맹지"],
      ],
    },
    splitEyebrow: "지번 중심 정밀 대조",
    splitTitle: "시골 땅이라도 지번만 알면 항공사진·공법 규제를 즉시 확인합니다",
    splitDesc: "직접 현장에 가보지 못해 땅 생김새를 모르더라도 시·군·읍·면·리 지번만 입력하시면 지적도, 용도지역, 토지거래허가구역 여부를 비대면으로 대조해 드립니다.",
    faqs: [
      ["기획부동산에서 매수한 임야 소수 지분도 매입하시나요?", "수십 명 이상으로 쪼개진 기획부동산 형태의 토지 지분은 활용과 권리 정리가 어려워 매입 제외 대상으로 분류됩니다."],
      ["농사를 안 짓고 있는 밭 지분인데 팔 때 농취증이 필요한가요?", "등기 이전 시 매수인 측 농지취득자격증명이 필요하며, 토지 위 불법 시설물이나 묘지가 없으면 정상 검토가 가능합니다."],
      ["지적도상 맹지인데 차가 다니는 시멘트 길은 붙어 있습니다.", "현황 도로의 지목과 소유자를 대조해 실제 진출입이 인정되는지 확인한 뒤 매입 조건을 판단합니다."],
      ["땅 위에 다른 공유자가 지은 무허가 건물이 있습니다.", "지상 건물 소유 경위와 법정지상권 성립 여지에 따라 보류되거나 별도 검토가 필요합니다."],
    ],
  },
  {
    slug: "co-ownership-dispute",
    defaultType: "공유자 갈등",
    title: "공유자 갈등 및 분쟁자료 검토",
    short: "연락 두절, 점유 갈등, 소송 진행 지분의 보류 사유를 확인합니다.",
    h1: "공유자 갈등이 길어질수록 소송 외 정리 기준이 필요합니다",
    desc: "연락 두절된 공유자, 공유물분할청구 소송, 처분금지가처분, 한쪽의 일방 점유 등 분쟁 이력을 기준으로 매입 가능성과 보류 사유를 확인합니다.",
    bluf: "공유자와 연락이 닿지 않거나 공유물분할 소송이 진행 중이더라도, 등기부상 처분금지가처분이나 5년 불분할 특약이 없다면 본인 지분만의 매매는 가능합니다. 다만 사해행위 우려나 본안 소송 리스크는 엄격히 가려냅니다.",
    points: [
      { title: "연락 두절·사망 공유자 구조 점검", detail: "행방불명, 해외 체류, 사망 후 상속 미등기 등 타 공유자의 등기상 상태를 확인합니다." },
      { title: "소송·가처분·불분할 특약 확인", detail: "등기부에 처분금지가처분이나 민법 제268조 불분할 등기가 올라와 있는지 대조합니다." },
      { title: "일방 점유 및 사해행위 필터링", detail: "특정 공유자의 무단 점유 기간을 확인하며, 채권자 강제집행 회피 목적 매각은 제외합니다." },
    ],
    table: {
      caption: "분쟁·연락 두절 상황별 매도 가능 여부",
      headers: ["갈등 유형", "매매 등기 가능성", "핵심 확인 요소"],
      rows: [
        ["타 공유자 연락 두절", "단독 매도 검토 가능", "상대방 사망·상속 미등기 여부 참고"],
        ["공유물분할 소송 중", "가처분 없으면 가능", "소장 진행 단계 및 소 취하·승계 조율"],
        ["처분금지가처분 등기", "본안 종료 전 보류", "가처분 원인 채권 및 해제 가능성"],
      ],
    },
    splitEyebrow: "비공개 1차 판단",
    splitTitle: "상대방과 감정 대립 없이 내 지분 매입 가능성만 조용히 확인하세요",
    splitDesc: "내용증명을 보내기 전이나 소송을 시작하기 전, 본인 지분의 직접 매입 가능 여부를 먼저 파악해 두면 시간과 소송비용을 아끼는 판단 근거가 됩니다.",
    faqs: [
      ["전 배우자 또는 옛 지인과 공유 중인데 5년 넘게 연락이 끊겼습니다.", "등기부상 일반 공유지분이고 가처분이 없다면 상대방 연락처나 동의 없이도 본인 지분 매입 검토가 가능합니다."],
      ["상대방이 이미 공유물분할 소송을 걸어왔는데 지금 지분을 팔 수 있나요?", "등기부에 처분금지가처분이 기입되지 않았다면 소송 중에도 본인 지분 처분이 가능하므로 소송 번호를 함께 알려주세요."],
      ["채무 독촉을 피하려고 지분을 급하게 넘기려는데 가능한가요?", "채권자의 강제집행을 면탈할 목적이 있는 사해행위(민법 제406조) 우려 물건은 매입 검토 대상에서 제외됩니다."],
      ["공유자 중 한 명이 사망했는데 자손들이 상속등기를 안 했습니다.", "타 공유자 사망 상태여도 살아 있는 본인 지분의 매매 자체는 가능하며, 전체 공유자 구조를 확인해 조건을 안내합니다."],
    ],
  },
  {
    slug: "commercial-share",
    defaultType: "상가·건물 지분",
    title: "상가·건물 지분 검토",
    short: "임대차, 월세 배분, 위반건축물, 관리비·권리관계를 함께 검토합니다.",
    h1: "상가와 건물 지분은 임차인·월세·건축물대장 확인이 핵심입니다",
    desc: "상가, 근린생활시설, 꼬마빌딩 공유지분의 과반수 지분 여부, 세입자 임대차 조건, 월세 미정산, 위반건축물 등재 여부를 자료 기준으로 확인합니다.",
    bluf: "상가·건물 공유지분은 과반수(민법 제265조) 여부에 따라 임대차 결정권이 갈립니다. 세입자 대항력·월세 배분 분쟁, 건축물대장상 위반건축물 이행강제금, 토지·건물 지분 일치 여부를 함께 점검해 매입 조건을 안내합니다.",
    points: [
      { title: "임대차 계약 주체와 세입자 현황", detail: "과반수 동의로 적법 계약된 임차인인지, 월세·전세금 규모와 만기일이 언제인지 확인합니다." },
      { title: "월세 미정산과 관리비 체납 점검", detail: "다른 공유자의 월세 독식 분쟁이나 공실 상가의 관리비 연체 내역을 구분해 파악합니다." },
      { title: "건축물대장과 토지·건물 대조", detail: "불법 증축·용도변경으로 인한 위반건축물 등재 여부와 토지·건물 지분율 일치를 대조합니다." },
    ],
    table: {
      caption: "상가·건물 공유지분 핵심 체크표",
      headers: ["점검 항목", "세부 확인 내용", "매입 검토 영향"],
      rows: [
        ["지분 비중", "과반수 초과 vs 소수 지분", "임대차 갱신·해지 주도권 판단"],
        ["건축물대장", "위반건축물 표기 및 승강기·주차", "매년 부과되는 이행강제금 반영"],
        ["임차·수익", "보증 규모, 월세 수령자, 공실 기간", "수익 분배 분쟁 및 체납 관리비 정산"],
      ],
    },
    splitEyebrow: "세입자 비노출 원칙",
    splitTitle: "임차인이나 동업자에게 알리지 않고 1차 매입 검토를 진행합니다",
    splitDesc: "영업 중인 상가 세입자에게 매도 논의가 새어 나가면 불필요한 마찰이 생길 수 있습니다. 초기 검토는 등기부와 건축물대장만으로 조용히 처리합니다.",
    faqs: [
      ["동업자와 공동 매입한 상가인데 동업자가 월세를 혼자 갖고 안 나눠줍니다.", "등기부에 합유가 아닌 일반 공유지분으로 등재되어 있다면 동업자 동의 없이도 본인 지분 매도 검토가 가능합니다."],
      ["건물에 위반건축물 딱지가 붙어 있으면 매입이 안 되나요?", "위반 면적과 원상복구 가능성, 이행강제금 수준을 건축물대장으로 확인한 뒤 매입 가능 여부를 개별 판단합니다."],
      ["임대차 계약서가 제 손에 없고 동업자만 갖고 있습니다.", "호수와 대략적인 업종·입주 시기 정도만 메모해 주셔도 공적장부와 함께 1차 검토를 시작할 수 있습니다."],
      ["토지 지분과 건물 지분 비율이 서로 다른 꼬마빌딩도 가능한가요?", "토지와 건물 등기부를 함께 열람해 양쪽 지분을 묶어 매도할 수 있는지 일괄 검토해 드립니다."],
    ],
  },
];

const faqItems = [
  ["공유자 동의 없이 제 지분만 팔 수 있나요?", "자기 지분 처분은 가능하지만 실제 매입 가능 여부는 지분율, 점유 상태, 권리관계, 공유자 수를 확인한 뒤 안내합니다."],
  ["사건번호만 있어도 상담이 가능한가요?", "가능합니다. 법원명, 사건번호, 매각기일이나 물건번호가 있으면 1차 검토를 시작할 수 있습니다."],
  ["지분경매 낙찰 후에도 상담할 수 있나요?", "가능합니다. 낙찰 후에는 공유자 구조, 권리관계, 점유 상태를 자료 기준으로 확인합니다."],
  ["토지 지분도 매입 검토가 되나요?", "가능합니다. 다만 맹지, 도로, 지목, 용도지역 등 자료상 제한에 따라 보류될 수 있습니다."],
  ["상담하면 반드시 매각해야 하나요?", "아닙니다. 먼저 매입 가능성, 검토 범위, 보류 사유, 추가자료 필요 여부를 확인한 뒤 결정하면 됩니다."],
  ["검토에 필요한 자료는 무엇인가요?", "주소, 사건번호, 등기부등본, 지분율, 공유자 수, 현재 점유 상태가 있으면 정확도가 올라갑니다. 자료가 부족해도 1차 접수는 가능합니다."],
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function write(file, content) {
  const target = path.join(root, file);
  ensureDir(path.dirname(target));
  fs.writeFileSync(target, `${content.trim()}\n`, "utf8");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function layout({ title, description, pathName = "/", body, extraSchema = "" }) {
  const canonical = `${siteUrl}${pathName === "/" ? "/" : pathName}`;
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <meta property="og:locale" content="ko_KR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteUrl}/assets/hero-consultation.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#173b35">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="alternate" type="application/rss+xml" title="${brand} RSS" href="${siteUrl}/rss.xml">
  <link rel="preload" as="image" href="/assets/hero-consultation.png">
  <link rel="stylesheet" href="/assets/styles.css?v=${assetVersion}">
  <script type="application/ld+json">${JSON.stringify(baseGraphSchema())}</script>
  ${extraSchema}
</head>
<body>
  <a class="skip-link" href="#main">본문 바로가기</a>
  ${header()}
  ${mobileNav()}
  <main id="main">${body}</main>
  ${footer()}
  <div class="mobile-cta" aria-label="빠른 상담">
    <a href="tel:${tel}" aria-label="전화 상담 ${phone}"><i data-lucide="phone"></i><span>${phone}</span></a>
    <a href="/#consult"><i data-lucide="clipboard-check"></i><span>무료 접수</span></a>
  </div>
  <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js" defer></script>
  <script src="/assets/main.js?v=${assetVersion}" defer></script>
</body>
</html>`;
}

function header() {
  return `<header class="site-header">
    <a class="brand" href="/" aria-label="${brand} 홈">
      <span class="brand-mark">J</span>
      <span class="brand-text">Jauction 지분매입</span>
    </a>
    <nav class="primary-nav" aria-label="주요 메뉴">
      <a href="/#screening">검토 기준</a>
      <a href="/#services">서비스</a>
      <a href="/#process">검토 흐름</a>
      <a href="/blog/">블로그</a>
      <a href="/faq/">FAQ</a>
    </nav>
    <div class="header-actions">
      <a class="header-call" href="tel:${tel}" aria-label="전화 상담 ${phone}"><i data-lucide="phone"></i><span>${phone}</span></a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="메뉴 열기">
        <i data-lucide="menu"></i>
      </button>
    </div>
  </header>`;
}

function mobileNav() {
  return `<nav id="mobile-nav" class="mobile-nav" aria-label="모바일 메뉴" hidden>
    <a href="/#screening">검토 기준</a>
    <a href="/#services">서비스</a>
    <a href="/#process">검토 흐름</a>
    <a href="/blog/">블로그</a>
    <a href="/faq/">FAQ</a>
    <a class="mobile-nav-cta" href="/#consult">무료 1차 검토 접수</a>
  </nav>`;
}

function footer() {
  return `<footer class="site-footer">
    <div>
      <strong>${brand}</strong>
      <p>공유물 지분 매입 가능성 검토와 상담 접수를 위한 정적 랜딩 사이트입니다. 구체적인 법률·세무 판단은 사건 자료 확인 후 별도 전문가 검토가 필요할 수 있습니다.</p>
      <p class="corp-meta">주식회사 제이옥션 | 대표 주현경 | 사업자등록번호 141-81-33247 | 본점 서울 강남구 논현로 715 5층</p>
    </div>
    <nav class="footer-links" aria-label="하단 메뉴">
      <a href="/privacy/">개인정보 처리방침</a>
      <a href="/faq/">FAQ</a>
      <a href="tel:${tel}">${phone}</a>
    </nav>
  </footer>`;
}

function baseGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: brand,
        legalName: "주식회사 제이옥션",
        taxID: "141-81-33247",
        url: siteUrl,
        telephone: phone,
        logo: `${siteUrl}/favicon.svg`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "논현로 715 5층",
          addressLocality: "강남구",
          addressRegion: "서울특별시",
          addressCountry: "KR",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: brand,
        url: siteUrl,
        telephone: phone,
        areaServed: "KR",
        serviceType: ["공유물 지분 매입 상담", "지분경매 검토", "상속 지분 정리", "토지 지분 매입 검토"],
        image: `${siteUrl}/assets/hero-consultation.png`,
        parentOrganization: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: brand,
        url: siteUrl,
        inLanguage: "ko-KR",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };
}

function breadcrumbSchema(items) {
  return `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  })}</script>`;
}

function faqSchema(items = faqItems) {
  return `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  })}</script>`;
}

function serviceSchema(service, pathName) {
  return `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    provider: { "@type": "ProfessionalService", name: brand, url: siteUrl },
    areaServed: "KR",
    url: `${siteUrl}${pathName}`,
    description: service.desc,
  })}</script>`;
}

function homePage() {
  const title = "공유지분 매입｜상속지분 매도 상담";
  const description = "공유물 지분, 상속 지분, 토지 지분, 지분경매 사건을 검토해 매입 가능성과 보류 사유를 안내하는 지분매입 전문 랜딩입니다.";
  const serviceCards = services.map((item) => `<article class="service-card">
      <div class="card-icon"><i data-lucide="${iconFor(item.slug)}"></i></div>
      <h3>${item.title}</h3>
      <p>${item.short}</p>
      <a href="/services/${item.slug}/">자세히 보기</a>
    </article>`).join("");
  const faqHome = faqItems.slice(0, 5).map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
  const body = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">공유지분 매도 · 지분경매 · 상속지분 정리</p>
        <h1>팔기 어려운 공유물 지분, 검토 후 매입 가능성을 제안합니다</h1>
        <p class="lead">공유자 합의가 멈춘 아파트·토지·상가 지분, 상속으로 생긴 소액 지분, 지분경매 낙찰 전후 사건을 등기와 사건자료 기준으로 확인합니다.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#consult"><i data-lucide="file-search"></i><span>내 지분 검토 요청</span></a>
          <a class="btn btn-secondary" href="tel:${tel}"><i data-lucide="phone-call"></i><span>${phone}</span></a>
        </div>
        <dl class="trust-strip">
          <div><dt>검토 기준</dt><dd>등기부·사건자료·점유 상태</dd></div>
          <div><dt>대상 지분</dt><dd>아파트·토지·상가·건물</dd></div>
          <div><dt>진행 방식</dt><dd>자료 확인 후 매입 조건 제안</dd></div>
        </dl>
      </div>
    </section>

    <section class="band intro-band" id="screening">
      <div class="section-head">
        <p class="eyebrow">먼저 보는 기준</p>
        <h2>공유지분은 시세보다 정리 구조가 먼저입니다</h2>
        <p>같은 1/2 지분이라도 공유자 수, 점유자, 임대차, 도로 조건에 따라 매입 가능성과 보류 사유가 달라집니다.</p>
      </div>
      <div class="metric-grid">
        <article><strong>01</strong><h3>지분율과 공유자 수</h3><p>검토 가능 범위와 보류 사유를 좌우합니다.</p></article>
        <article><strong>02</strong><h3>점유·임대차 상태</h3><p>실제 사용 관계와 추가 확인 항목을 먼저 봅니다.</p></article>
        <article><strong>03</strong><h3>권리관계와 제한</h3><p>압류, 근저당, 유치권, 법정지상권 가능성을 확인합니다.</p></article>
        <article><strong>04</strong><h3>분쟁·보류 사유</h3><p>분쟁 이력, 공동명의 구조, 자료상 제한을 구분합니다.</p></article>
      </div>
    </section>

    <section class="band service-band" id="services">
      <div class="section-head">
        <p class="eyebrow">상담 범위</p>
        <h2>매도하려는 지분의 유형에 맞춰 검토합니다</h2>
      </div>
      <div class="service-grid">${serviceCards}</div>
    </section>

    <section class="band form-band" id="consult">
      <div class="consult-layout">
        <div class="consult-copy">
          <p class="eyebrow">무료 1차 접수</p>
          <h2>주소나 사건번호만 있어도 검토를 시작할 수 있습니다</h2>
          <p>상담 요청이 들어오면 등기, 지분율, 공유자 수, 점유 상태, 경매 진행 여부를 확인해 매입 가능성·보류 사유·추가 자료를 안내합니다.</p>
          <ul class="check-list">
            <li><i data-lucide="check"></i><span>등기부·매각물건명세서 기준 검토</span></li>
            <li><i data-lucide="check"></i><span>권리관계와 보류 사유 분리</span></li>
            <li><i data-lucide="check"></i><span>매입 가능, 보류, 추가자료 필요 사유 안내</span></li>
          </ul>
        </div>
        ${leadForm()}
      </div>
    </section>

    <section class="band process-band" id="process">
      <div class="section-head">
        <p class="eyebrow">검토 흐름</p>
        <h2>접수부터 회신까지 필요한 항목만 정리합니다</h2>
      </div>
      <ol class="process-list">
        <li><strong>기본정보 접수</strong><span>주소, 사건번호, 지분율, 연락처 확인</span></li>
        <li><strong>공적자료 확인</strong><span>등기부, 사건자료, 건축물·토지 정보 검토</span></li>
        <li><strong>리스크 분류</strong><span>점유, 임대차, 공유자 수, 권리 제한 구분</span></li>
        <li><strong>1차 회신</strong><span>매입 가능, 보류, 추가자료 필요 사유 안내</span></li>
        <li><strong>후속 안내</strong><span>자료 보완과 연락 가능 시간 확인</span></li>
      </ol>
    </section>

    <section class="band risk-band">
      <div class="section-head">
        <p class="eyebrow">보류될 수 있는 사유</p>
        <h2>매입 검토는 가능성과 리스크를 함께 확인합니다</h2>
      </div>
      <div class="risk-table" role="table" aria-label="지분 매입 검토 리스크">
        <div role="row"><strong>권리관계 복잡</strong><span>가압류, 근저당, 유치권, 법정지상권 등은 별도 확인이 필요합니다.</span></div>
        <div role="row"><strong>점유자 불명확</strong><span>실사용자, 임차인, 무단점유 여부가 불명확하면 추가 확인이 필요합니다.</span></div>
        <div role="row"><strong>공유자 구조 복잡</strong><span>공유자 수가 많거나 연락이 어려우면 검토 기간과 보류 사유를 별도로 봅니다.</span></div>
        <div role="row"><strong>토지 이용 제한</strong><span>맹지, 도로 문제, 개발 제한 등은 별도 확인이 필요합니다.</span></div>
      </div>
    </section>

    <section class="band case-band">
      <div class="section-head">
        <p class="eyebrow">주요 유입 상황</p>
        <h2>이런 지분이면 먼저 문의해 볼 수 있습니다</h2>
      </div>
      <div class="case-grid">
        <article><h3>상속 아파트 1/6 지분</h3><p>가족 공동명의가 장기화된 경우 점유자, 공유자 수, 등기 상태를 확인합니다.</p></article>
        <article><h3>맹지 토지 1/8 지분</h3><p>도로 접면, 지목, 개발 제한 등 자료상 보류 사유를 먼저 확인합니다.</p></article>
        <article><h3>지분경매 낙찰 전 사건</h3><p>사건자료, 점유 상태, 권리관계 등 접수 전 확인 항목을 정리합니다.</p></article>
        <article><h3>상가·건물 일부 지분</h3><p>임대차, 점유 상태, 관리비, 권리관계를 자료 기준으로 봅니다.</p></article>
      </div>
    </section>

    <section class="band faq-band">
      <div class="section-head">
        <p class="eyebrow">FAQ</p>
        <h2>자주 묻는 질문</h2>
      </div>
      <div class="faq-list">${faqHome}</div>
      <p class="center-link"><a href="/faq/">FAQ 전체 보기</a></p>
    </section>

    <section class="final-cta">
      <div>
        <p class="eyebrow">1차 검토 접수</p>
        <h2>지금 가진 지분이 매입 가능한지 먼저 확인하세요</h2>
      </div>
      <a class="btn btn-primary" href="#consult"><i data-lucide="clipboard-check"></i><span>상담 접수하기</span></a>
    </section>`;
  write("index.html", layout({ title, description, pathName: "/", body, extraSchema: faqSchema(faqItems.slice(0, 5)) }));
}

function iconFor(slug) {
  return {
    "share-purchase": "hand-coins",
    "share-auction": "gavel",
    "inherited-share": "landmark",
    "land-share": "land-plot",
    "co-ownership-dispute": "scale",
    "commercial-share": "building-2",
  }[slug] || "file-search";
}

function leadForm(defaultType = "") {
  const options = [
    "공유물 지분 매도",
    "지분경매 사건 검토",
    "상속 지분 정리",
    "토지 지분",
    "상가·건물 지분",
    "공유자 갈등",
  ].map((opt) => `<option${opt === defaultType ? " selected" : ""}>${opt}</option>`).join("");
  return `<form class="lead-form" data-lead-form data-endpoint="${leadEndpoint}" data-default-type="${escapeHtml(defaultType)}" novalidate>
          <input type="text" name="company_website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
          <input type="hidden" name="submitted_at" value="">
          <label>이름<input name="name" autocomplete="name" required></label>
          <label>연락처<input name="phone" autocomplete="tel" inputmode="tel" pattern="[0-9+\\-\\s().]{8,30}" title="연락처는 숫자, +, -, 공백, 괄호만 입력해 주세요. 예: 01012345678" required></label>
          <label>이메일<input name="email" type="email" autocomplete="email" placeholder="예: name@example.com"></label>
          <label>상담 유형
            <select name="type" required>
              <option value="">선택</option>
              ${options}
            </select>
          </label>
          <label>주소 또는 사건번호<input name="case_or_address" placeholder="예: 서울 ○○구 / 2026타경0000" required></label>
          <div class="form-row">
            <label>지분율<input name="share" placeholder="예: 1/2, 1/8, 모름"></label>
            <label>공유자 수<input name="owners" placeholder="예: 3명, 모름"></label>
          </div>
          <label>현재 상태
            <select name="status">
              <option>매도 검토 중</option>
              <option>협의 지연</option>
              <option>경매 진행 중</option>
              <option>낙찰 완료</option>
              <option>소송·조정 중</option>
              <option>모름</option>
            </select>
          </label>
          <label>상담 내용<textarea name="message" rows="4" placeholder="공유자 상황, 점유자, 매도 희망 여부, 궁금한 점을 적어주세요."></textarea></label>
          <label class="privacy-check"><input type="checkbox" name="privacy_agree" required><span>상담 접수와 회신을 위한 개인정보 수집·이용에 동의합니다.</span></label>
          <div class="form-result" role="status" aria-live="polite" tabindex="-1" hidden></div>
          <button class="btn btn-primary" type="submit"><i data-lucide="send"></i><span>상담신청 메일 보내기</span></button>
          <p class="form-note">입력한 내용은 상담신청 메일 발송, 지분 매입 가능성 검토와 상담 회신 목적으로만 저장됩니다.</p>
        </form>`;
}

function servicePage(service) {
  const pathName = `/services/${service.slug}/`;
  const crumbs = [
    { name: "홈", path: "/" },
    { name: "서비스", path: "/#services" },
    { name: service.title, path: pathName },
  ];
  const tableHtml = `
    <div class="geo-table-wrap">
      <table class="geo-table">
        <caption>${escapeHtml(service.table.caption)}</caption>
        <thead><tr>${service.table.headers.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr></thead>
        <tbody>${service.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>`;
  const body = `
    <section class="sub-hero">
      <div>
        <nav class="breadcrumb" aria-label="현재 위치">
          <a href="/">홈</a><span aria-hidden="true">/</span><a href="/#services">서비스</a><span aria-hidden="true">/</span><span>${escapeHtml(service.title)}</span>
        </nav>
        <p class="eyebrow">${escapeHtml(service.title)}</p>
        <h1>${escapeHtml(service.h1)}</h1>
        <p class="lead">${escapeHtml(service.desc)}</p>
        <div class="bluf-box">
          <strong>핵심 요약</strong>
          <p>${escapeHtml(service.bluf)}</p>
        </div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#consult"><i data-lucide="file-search"></i><span>이 유형 바로 접수하기</span></a>
          <a class="btn btn-secondary" href="tel:${tel}"><i data-lucide="phone"></i><span>${phone}</span></a>
        </div>
      </div>
    </section>
    <section class="band intro-band">
      <div class="section-head">
        <p class="eyebrow">검토 포인트</p>
        <h2>${escapeHtml(service.title)}에서 먼저 확인하는 것</h2>
      </div>
      <div class="metric-grid">${service.points.map((point, index) => `<article><strong>${String(index + 1).padStart(2, "0")}</strong><h3>${escapeHtml(point.title)}</h3><p>${escapeHtml(point.detail)}</p></article>`).join("")}</div>
      ${tableHtml}
    </section>
    <section class="band split-band">
      <div class="split-copy">
        <div>
          <p class="eyebrow">${escapeHtml(service.splitEyebrow)}</p>
          <h2>${escapeHtml(service.splitTitle)}</h2>
        </div>
        <p>${escapeHtml(service.splitDesc)}</p>
      </div>
    </section>
    <section class="band faq-band">
      <div class="section-head">
        <p class="eyebrow">자주 묻는 질문</p>
        <h2>${escapeHtml(service.title)} 핵심 FAQ</h2>
      </div>
      <div class="faq-list">${service.faqs.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join("")}</div>
    </section>
    <section class="band form-band" id="consult">
      <div class="consult-layout">
        <div class="consult-copy">
          <p class="eyebrow">빠른 접수</p>
          <h2>${escapeHtml(service.title)} 자료를 남겨주세요</h2>
          <p>주소, 사건번호, 지분율, 공유자 수, 현재 상태를 남기면 검토 순서를 잡을 수 있습니다.</p>
        </div>
        ${leadForm(service.defaultType)}
      </div>
    </section>`;
  write(`services/${service.slug}/index.html`, layout({
    title: `${service.title} | ${brand}`,
    description: service.desc,
    pathName,
    body,
    extraSchema: `${breadcrumbSchema(crumbs)}\n  ${serviceSchema(service, pathName)}\n  ${faqSchema(service.faqs)}`,
  }));
}

function faqPage() {
  const body = `
    <section class="sub-hero compact">
      <div>
        <p class="eyebrow">FAQ</p>
        <h1>공유지분 매입 상담 전 자주 묻는 질문</h1>
        <p class="lead">상담 가능 여부, 필요한 자료, 지분경매와 분쟁자료 확인 항목을 미리 확인할 수 있습니다.</p>
      </div>
    </section>
    <section class="band faq-band">
      <div class="faq-list">${faqItems.map(([q, a]) => `<details open><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
    </section>
    <section class="final-cta">
      <div><p class="eyebrow">자료가 부족해도 시작 가능</p><h2>주소나 사건번호부터 접수하세요</h2></div>
      <a class="btn btn-primary" href="/#consult"><i data-lucide="clipboard-check"></i><span>상담 접수하기</span></a>
    </section>`;
  write("faq/index.html", layout({
    title: `FAQ | ${brand}`,
    description: "공유물 지분 매입, 지분경매, 상속 지분, 토지 지분 상담 전 자주 묻는 질문입니다.",
    pathName: "/faq/",
    body,
    extraSchema: faqSchema(faqItems),
  }));
}

function privacyPage() {
  const body = `
    <section class="sub-hero compact">
      <div>
        <p class="eyebrow">개인정보 처리방침</p>
        <h1>상담 접수 개인정보 처리 기준</h1>
        <p class="lead">상담 접수와 회신에 필요한 최소 정보만 확인하는 것을 기준으로 합니다.</p>
      </div>
    </section>
    <section class="band text-page">
      <article>
        <h2>수집 항목</h2>
        <p>이름, 연락처, 상담 유형, 주소 또는 사건번호, 지분율, 공유자 수, 상담 내용, 개인정보 동의 여부를 상담 회신 목적으로 확인할 수 있습니다.</p>
        <h2>이용 목적</h2>
        <p>공유지분 매입 가능성 검토, 추가 자료 안내, 상담 회신에 사용합니다.</p>
        <h2>보관 기준</h2>
        <p>접수된 상담 내역은 Cloudflare Workers 및 D1 데이터베이스에 암호화 저장되며, 상담 목적 달성 후 1년 경과 시 또는 신청자의 삭제 요청 시 지체 없이 파기합니다.</p>
        <h2>문의</h2>
        <p>개인정보 관련 문의는 전화 <a href="tel:${tel}">${phone}</a>로 연락할 수 있습니다.</p>
      </article>
    </section>`;
  write("privacy/index.html", layout({
    title: `개인정보 처리방침 | ${brand}`,
    description: "Jauction 지분매입 상담센터의 상담 접수 개인정보 처리 기준입니다.",
    pathName: "/privacy/",
    body,
  }));
}

function notFoundPage() {
  const body = `
    <section class="sub-hero compact">
      <div>
        <p class="eyebrow">404</p>
        <h1>페이지를 찾을 수 없습니다</h1>
        <p class="lead">공유지분 매입 상담은 홈 화면에서 다시 접수할 수 있습니다.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="/"><i data-lucide="home"></i><span>홈으로 이동</span></a>
          <a class="btn btn-secondary" href="tel:${tel}"><i data-lucide="phone"></i><span>${phone}</span></a>
        </div>
      </div>
    </section>`;
  write("404.html", layout({
    title: `페이지 없음 | ${brand}`,
    description: "요청한 페이지를 찾을 수 없습니다.",
    pathName: "/404.html",
    body,
  }));
}

function assets() {
  ensureDir(path.join(root, "assets"));
  if (fs.existsSync(sourceHero)) {
    fs.copyFileSync(sourceHero, path.join(root, "assets", "hero-consultation.png"));
  }
  write("assets/styles.css", css());
  write("assets/main.js", js());
  write("favicon.svg", faviconSvg());
  write(".nojekyll", "");
}

function faviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="#173b35"/>
  <path d="M34 14v23c0 8-5 13-13 13-3 0-6-1-8-2l3-8c1 1 3 1 5 1 3 0 5-2 5-6V14h8z" fill="#ffffff"/>
  <path d="M40 42h12v8H40z" fill="#b88746"/>
</svg>`;
}

function css() {
  return `
:root {
  --ink: #17201c;
  --muted: #5e6862;
  --line: #dfe5df;
  --paper: #ffffff;
  --soft: #f4f7f2;
  --deep: #173b35;
  --deep-2: #0e2d29;
  --accent: #b88746;
  --accent-dark: #7a5628;
  --blue-soft: #e9f0f4;
  --danger-soft: #f8eee9;
  --radius: 8px;
  --shadow: 0 18px 50px rgba(15, 45, 38, 0.14);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  color: var(--ink);
  font-family: "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", Arial, sans-serif;
  background: var(--paper);
  letter-spacing: 0;
}
a { color: inherit; }
.skip-link {
  position: fixed;
  left: 12px;
  top: 12px;
  z-index: 200;
  transform: translateY(-160%);
  padding: 10px 14px;
  color: white;
  background: var(--deep);
  border-radius: 8px;
}
.skip-link:focus { transform: translateY(0); }
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 0 32px;
  background: rgba(255, 255, 255, 0.95);
  border-bottom: 1px solid rgba(223, 229, 223, 0.95);
  backdrop-filter: blur(14px);
}
.brand, .header-call, .primary-nav a, .btn, .service-card a, .center-link a, .footer-links a { text-decoration: none; }
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 900;
  white-space: nowrap;
}
.brand-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  color: white;
  background: var(--deep);
  border-radius: 7px;
}
.brand-text { overflow-wrap: normal; }
.primary-nav {
  display: flex;
  gap: 22px;
  font-size: 15px;
  color: var(--muted);
}
.primary-nav a:hover { color: var(--deep); }
.header-call {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 16px;
  color: white;
  background: var(--deep);
  border-radius: 8px;
  font-weight: 900;
  white-space: nowrap;
}
svg { flex: 0 0 auto; }
.header-call svg, .btn svg, .check-list svg, .mobile-cta svg { width: 18px; height: 18px; }
.hero {
  min-height: calc(78vh - 72px);
  display: grid;
  align-items: center;
  padding: 72px 32px 58px;
  background:
    linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.89) 42%, rgba(255,255,255,0.48) 72%, rgba(255,255,255,0.32) 100%),
    url("/assets/hero-consultation.png") center / cover no-repeat;
}
.hero-copy, .sub-hero > div {
  width: min(1120px, 100%);
  margin: 0 auto;
}
.eyebrow {
  margin: 0 0 12px;
  color: var(--accent-dark);
  font-size: 14px;
  font-weight: 900;
}
h1, h2, h3, p { word-break: keep-all; overflow-wrap: break-word; }
h1 {
  max-width: 780px;
  margin: 0;
  font-size: 50px;
  line-height: 1.16;
  letter-spacing: 0;
}
.lead {
  max-width: 720px;
  margin: 22px 0 0;
  color: #2f3935;
  font-size: 20px;
  line-height: 1.68;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 50px;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: 8px;
  font-weight: 900;
  cursor: pointer;
}
.btn-primary { color: white; background: var(--deep); }
.btn-primary:hover { background: var(--deep-2); }
.btn-secondary {
  color: var(--deep);
  background: rgba(255, 255, 255, 0.92);
  border-color: var(--deep);
}
.trust-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 42px 0 0;
}
.trust-strip div {
  min-width: 190px;
  padding: 16px 18px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--line);
  border-radius: 8px;
}
.trust-strip dt {
  margin-bottom: 5px;
  color: var(--muted);
  font-size: 13px;
}
.trust-strip dd { margin: 0; font-weight: 900; }
.band { padding: 84px 32px; }
.band > *, .consult-layout, .final-cta, .site-footer {
  width: min(1120px, 100%);
  margin-left: auto;
  margin-right: auto;
}
.intro-band, .process-band, .faq-band { background: var(--soft); }
.service-band { background: white; }
.section-head {
  max-width: 760px;
  margin: 0 auto 34px;
  text-align: center;
}
.section-head h2, .consult-layout h2, .split-copy h2, .final-cta h2 {
  margin: 0;
  font-size: 34px;
  line-height: 1.28;
  letter-spacing: 0;
}
.section-head p:not(.eyebrow) {
  color: var(--muted);
  line-height: 1.75;
}
.metric-grid, .service-grid, .case-grid {
  display: grid;
  gap: 16px;
}
.metric-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.metric-grid article, .service-card, .case-grid article {
  padding: 24px;
  background: white;
  border: 1px solid var(--line);
  border-radius: 8px;
}
.metric-grid strong {
  color: var(--accent-dark);
  font-weight: 900;
}
.metric-grid h3, .service-card h3, .case-grid h3 {
  margin: 14px 0 10px;
  font-size: 19px;
}
.metric-grid p, .service-card p, .case-grid p, .consult-layout p, .split-copy p, .site-footer p, .faq-list p, .text-page p {
  margin: 0;
  color: var(--muted);
  line-height: 1.75;
}
.service-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.service-card {
  min-height: 232px;
  display: flex;
  flex-direction: column;
}
.card-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  color: var(--deep);
  background: var(--blue-soft);
  border-radius: 8px;
}
.card-icon svg { width: 23px; height: 23px; }
.service-card a {
  margin-top: auto;
  padding-top: 18px;
  color: var(--deep);
  font-weight: 900;
}
.form-band { color: white; background: var(--deep); }
.consult-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(360px, 1fr);
  gap: 42px;
  align-items: start;
}
.consult-copy .eyebrow { color: #dfb879; }
.consult-layout p { color: rgba(255, 255, 255, 0.78); }
.check-list {
  display: grid;
  gap: 12px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
}
.check-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.9);
}
.lead-form {
  display: grid;
  gap: 14px;
  padding: 24px;
  color: var(--ink);
  background: white;
  border-radius: 8px;
  box-shadow: var(--shadow);
}
.lead-form label {
  display: grid;
  gap: 7px;
  font-size: 14px;
  font-weight: 900;
}
.lead-form input, .lead-form select, .lead-form textarea {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 12px 13px;
  font: inherit;
  color: var(--ink);
  background: white;
}
.lead-form textarea { resize: vertical; }
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.hp-field {
  position: absolute;
  left: -9999px;
  width: 1px !important;
  height: 1px;
  opacity: 0;
}
.privacy-check {
  display: grid !important;
  grid-template-columns: 18px 1fr;
  align-items: start;
  gap: 9px !important;
  font-weight: 700 !important;
}
.privacy-check input { width: 18px; margin-top: 2px; }
.form-note {
  font-size: 13px;
}
.form-result {
  padding: 14px;
  color: var(--deep);
  background: var(--soft);
  border: 1px solid var(--line);
  border-radius: 8px;
  line-height: 1.7;
  outline: none;
}
.form-result[data-state="success"] {
  color: #0d4a32;
  background: #eaf7ef;
  border-color: #8fd3a8;
}
.form-result[data-state="error"] {
  color: #842018;
  background: #fff0ed;
  border-color: #e2a39a;
}
.form-result[data-state="pending"] {
  color: #61420f;
  background: #fff7df;
  border-color: #e6c46d;
}
.form-result a {
  display: inline-flex;
  margin-top: 10px;
  margin-right: 8px;
  padding: 9px 12px;
  color: white;
  background: var(--deep);
  border-radius: 7px;
  text-decoration: none;
  font-weight: 900;
}
.feedback-modal[hidden] {
  display: none;
}
.feedback-modal {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 18px;
  background: rgba(15, 25, 21, 0.62);
}
.feedback-modal-panel {
  position: relative;
  display: grid;
  gap: 14px;
  width: min(100%, 480px);
  max-height: calc(100vh - 36px);
  overflow: auto;
  padding: 26px;
  color: var(--ink);
  background: white;
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow);
  outline: none;
}
.feedback-modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--muted);
  background: white;
  cursor: pointer;
  font-size: 18px;
  font-weight: 900;
}
.feedback-modal-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: white;
  background: var(--deep);
  border-radius: 999px;
  font-weight: 900;
}
.feedback-modal[data-state="success"] .feedback-modal-icon {
  background: #0d6a43;
}
.feedback-modal[data-state="error"] .feedback-modal-icon {
  background: #9f2f22;
}
.feedback-modal[data-state="pending"] .feedback-modal-icon {
  background: #b88746;
}
.feedback-modal h2 {
  margin: 0;
  padding-right: 34px;
  font-size: 24px;
  line-height: 1.25;
}
.feedback-modal p {
  margin: 0;
  color: var(--muted);
  line-height: 1.75;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.feedback-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.process-list {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.process-list li {
  min-height: 178px;
  padding: 22px;
  background: white;
  border: 1px solid var(--line);
  border-radius: 8px;
  counter-increment: step;
}
.process-list li::before {
  content: counter(step, decimal-leading-zero);
  display: block;
  margin-bottom: 28px;
  color: var(--accent-dark);
  font-weight: 900;
}
.process-list strong, .process-list span { display: block; }
.process-list span {
  margin-top: 10px;
  color: var(--muted);
  line-height: 1.6;
}
.risk-band { background: #fff; }
.risk-table {
  display: grid;
  border: 1px solid var(--line);
  border-radius: 8px;
  overflow: hidden;
}
.risk-table div {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 20px;
  padding: 18px 22px;
  border-bottom: 1px solid var(--line);
}
.risk-table div:last-child { border-bottom: 0; }
.risk-table strong { color: var(--deep); }
.risk-table span { color: var(--muted); line-height: 1.65; }
.case-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.split-band { color: white; background: var(--deep-2); }
.split-copy {
  display: grid;
  grid-template-columns: 0.9fr 1fr;
  gap: 50px;
  align-items: center;
}
.split-copy .eyebrow { color: #dfb879; }
.split-copy p { color: rgba(255, 255, 255, 0.78); font-size: 18px; }
.faq-list {
  display: grid;
  gap: 10px;
}
.faq-list details {
  background: white;
  border: 1px solid var(--line);
  border-radius: 8px;
}
.faq-list summary {
  cursor: pointer;
  padding: 18px 20px;
  font-weight: 900;
}
.faq-list p { padding: 0 20px 20px; }
.center-link { margin: 24px 0 0; text-align: center; }
.center-link a { color: var(--deep); font-weight: 900; }
.final-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 56px 32px;
}
.sub-hero {
  padding: 92px 32px 74px;
  background:
    linear-gradient(90deg, rgba(255,255,255,0.97), rgba(255,255,255,0.82), rgba(255,255,255,0.46)),
    url("/assets/hero-consultation.png") center / cover no-repeat;
}
.sub-hero.compact { padding-bottom: 64px; }
.text-page article {
  max-width: 860px;
  padding: 0;
}
.text-page h2 {
  margin: 30px 0 10px;
  font-size: 24px;
}
.site-footer {
  display: flex;
  justify-content: space-between;
  gap: 28px;
  padding: 42px 32px 96px;
  border-top: 1px solid var(--line);
}
.site-footer p {
  max-width: 680px;
  margin-top: 10px;
  font-size: 14px;
}
.footer-links {
  display: flex;
  gap: 16px;
  white-space: nowrap;
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.nav-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: white;
  color: var(--deep);
  cursor: pointer;
}
.nav-toggle svg {
  width: 21px;
  height: 21px;
  pointer-events: none;
}
.mobile-nav {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  z-index: 55;
  display: grid;
  gap: 4px;
  padding: 16px 18px 20px;
  background: white;
  border-bottom: 1px solid var(--line);
  box-shadow: var(--shadow);
}
.mobile-nav[hidden] { display: none; }
.mobile-nav a {
  padding: 12px 10px;
  color: var(--ink);
  text-decoration: none;
  font-weight: 800;
  border-radius: 6px;
}
.mobile-nav a.mobile-nav-cta {
  margin-top: 6px;
  text-align: center;
  color: white;
  background: var(--deep);
}
.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  font-size: 13px;
  color: var(--muted);
}
.breadcrumb a {
  color: var(--deep);
  text-decoration: none;
  font-weight: 700;
}
.bluf-box {
  margin: 22px 0 8px;
  padding: 18px 20px;
  background: var(--soft);
  border: 1px solid var(--line);
  border-left: 4px solid var(--deep);
  border-radius: 7px;
}
.bluf-box strong {
  display: block;
  margin-bottom: 6px;
  color: var(--deep);
  font-size: 15px;
}
.bluf-box p {
  margin: 0;
  color: var(--ink);
  line-height: 1.7;
}
.bluf-box ul {
  margin: 10px 0 0;
  padding-left: 18px;
  color: var(--muted);
  line-height: 1.65;
}
.geo-table-wrap {
  width: min(1120px, 100%);
  margin: 34px auto 0;
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: white;
}
.geo-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
  text-align: left;
}
.geo-table caption {
  padding: 14px 18px;
  text-align: left;
  font-weight: 900;
  color: var(--deep);
  background: var(--soft);
  border-bottom: 1px solid var(--line);
}
.geo-table th, .geo-table td {
  padding: 13px 18px;
  border-bottom: 1px solid var(--line);
  vertical-align: top;
  line-height: 1.6;
}
.geo-table th {
  font-weight: 800;
  color: var(--deep);
  background: #faf9f6;
}
.geo-table tbody tr:last-child td { border-bottom: 0; }
.blog-meta-date {
  margin-top: 12px;
  font-size: 13px;
  color: var(--muted);
}
.blog-index-hero, .blog-detail-hero {
  width: min(1180px, calc(100% - 64px));
  margin: 0 auto;
  padding: 72px 0 56px;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(420px, 1fr);
  gap: 42px;
  align-items: center;
}
.blog-index-copy h1, .blog-detail-copy h1 { max-width: 760px; }
.blog-index-media, .blog-detail-media {
  margin: 0;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow);
  background: var(--soft);
}
.blog-index-media img, .blog-detail-media img, .blog-card-media img, .blog-featured-media img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}
.blog-list-band, .blog-body-band { background: var(--soft); }
.blog-filter-row {
  width: min(1120px, 100%);
  margin: 0 auto 28px;
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
}
.blog-filter {
  flex: 0 0 auto;
  padding: 10px 13px;
  color: var(--deep);
  background: white;
  border: 1px solid var(--line);
  border-radius: 999px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 900;
}
.blog-featured-card {
  width: min(1120px, 100%);
  margin: 0 auto 48px;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
  gap: 28px;
  align-items: stretch;
  padding: 18px;
  background: white;
  border: 1px solid var(--line);
  border-radius: 8px;
}
.blog-featured-media {
  min-height: 280px;
  overflow: hidden;
  border-radius: 7px;
  background: var(--soft);
}
.blog-featured-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 10px 10px 10px 0;
}
.blog-featured-copy h2 { margin: 0; font-size: 30px; line-height: 1.32; }
.blog-featured-copy h2 a, .blog-card h3 a, .text-link { color: inherit; text-decoration: none; }
.blog-featured-copy p, .blog-card p, .blog-article p { color: var(--muted); line-height: 1.78; }
.text-link { margin-top: 18px; color: var(--deep); font-weight: 900; }
.blog-card-grid {
  width: min(1120px, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.blog-card {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  overflow: hidden;
  background: white;
  border: 1px solid var(--line);
  border-radius: 8px;
}
.blog-card-media { aspect-ratio: 16 / 9; background: var(--soft); }
.blog-card-body { display: flex; flex-direction: column; gap: 10px; padding: 20px; }
.blog-card h3 { margin: 0; font-size: 20px; line-height: 1.38; }
.blog-card p, .blog-featured-copy p { margin: 0; }
.blog-body-band { padding: 72px 32px; }
.blog-article { width: min(880px, 100%); margin: 0 auto; display: grid; gap: 28px; }
.blog-article-section, .blog-checklist, .blog-inline-cta {
  padding: 30px;
  background: white;
  border: 1px solid var(--line);
  border-radius: 8px;
}
.blog-article-section h2, .blog-checklist h2, .blog-inline-cta h2 { margin: 0 0 16px; font-size: 27px; line-height: 1.32; }
.blog-article-section p + p { margin-top: 14px; }
.blog-checklist ul { display: grid; gap: 12px; margin: 20px 0 0; padding: 0; list-style: none; }
.blog-checklist li { display: grid; grid-template-columns: 22px 1fr; gap: 10px; align-items: start; color: var(--muted); line-height: 1.65; }
.blog-checklist svg { width: 19px; height: 19px; margin-top: 3px; color: var(--accent-dark); }
.blog-inline-cta { display: flex; justify-content: space-between; align-items: center; gap: 24px; color: white; background: var(--deep); border-color: var(--deep); }
.blog-inline-cta .eyebrow { color: #dfb879; }
.blog-inline-cta h2 { margin-bottom: 0; }
.mobile-cta { display: none; }
@media (max-width: 980px) {
  .primary-nav { display: none; }
  .nav-toggle { display: inline-flex; }
  h1 { font-size: 40px; }
  .lead { font-size: 18px; }
  .metric-grid, .service-grid, .case-grid, .process-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .consult-layout, .split-copy { grid-template-columns: 1fr; }
  .blog-index-hero, .blog-detail-hero, .blog-featured-card { grid-template-columns: 1fr; }
  .blog-card-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .blog-featured-copy { padding: 0; }
}
@media (max-width: 680px) {
  .site-header {
    height: 64px;
    padding: 0 16px;
  }
  .brand-text { max-width: 178px; white-space: normal; line-height: 1.15; }
  .header-call span { display: none; }
  .hero {
    min-height: auto;
    padding: 54px 18px 42px;
    background:
      linear-gradient(180deg, rgba(255,255,255,0.94), rgba(255,255,255,0.84)),
      url("/assets/hero-consultation.png") 62% center / cover no-repeat;
  }
  .sub-hero { padding: 56px 18px 48px; }
  h1 { font-size: 31px; }
  .lead { font-size: 16px; }
  .btn { width: 100%; padding: 0 14px; }
  .trust-strip div { width: 100%; }
  .band { padding: 62px 18px; }
  .section-head h2, .consult-layout h2, .split-copy h2, .final-cta h2 { font-size: 27px; }
  .metric-grid, .service-grid, .case-grid, .process-list { grid-template-columns: 1fr; }
  .blog-index-hero, .blog-detail-hero { width: calc(100% - 36px); padding: 46px 0 38px; gap: 24px; }
  .blog-card-grid { grid-template-columns: 1fr; }
  .blog-filter-row { width: 100%; }
  .blog-featured-card { padding: 14px; }
  .blog-featured-copy h2 { font-size: 24px; }
  .blog-body-band { padding: 52px 18px; }
  .blog-article-section, .blog-checklist, .blog-inline-cta { padding: 22px; }
  .blog-article-section h2, .blog-checklist h2, .blog-inline-cta h2 { font-size: 23px; }
  .blog-inline-cta { flex-direction: column; align-items: stretch; }
  .consult-layout { gap: 28px; }
  .lead-form { padding: 18px; }
  .form-row { grid-template-columns: 1fr; }
  .risk-table div {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  .final-cta, .site-footer {
    flex-direction: column;
    align-items: flex-start;
  }
  .footer-links {
    flex-wrap: wrap;
    white-space: normal;
  }
  .mobile-cta {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 60;
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: white;
    border-top: 1px solid var(--line);
  }
  .mobile-cta a {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    min-height: 58px;
    color: var(--deep);
    text-decoration: none;
    font-weight: 900;
  }
  .mobile-cta a:first-child {
    color: white;
    background: var(--deep);
  }
  body { padding-bottom: 58px; }
}
`;
}

function js() {
  return `
window.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const submitThrottleMs = 60_000;
  const submitTimeoutMs = 20_000;

  const navToggle = document.querySelector(".nav-toggle");
  const mobileNavEl = document.querySelector("#mobile-nav");
  if (navToggle && mobileNavEl) {
    const closeNav = () => {
      mobileNavEl.hidden = true;
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "메뉴 열기");
    };
    navToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = mobileNavEl.hidden;
      mobileNavEl.hidden = !willOpen;
      navToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
      navToggle.setAttribute("aria-label", willOpen ? "메뉴 닫기" : "메뉴 열기");
    });
    mobileNavEl.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });
    document.addEventListener("click", (event) => {
      if (!mobileNavEl.hidden && !mobileNavEl.contains(event.target) && !navToggle.contains(event.target)) {
        closeNav();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNavEl.hidden) closeNav();
    });
  }

  const applyConsultType = (typeValue) => {
    if (!typeValue) return;
    document.querySelectorAll('[data-lead-form] select[name="type"]').forEach((select) => {
      const match = Array.from(select.options).find((opt) => opt.value === typeValue || opt.textContent.trim() === typeValue);
      if (match) select.value = match.value;
    });
  };

  const urlParams = new URLSearchParams(window.location.search);
  let queryType = urlParams.get("type");
  if (!queryType && window.location.hash.includes("?")) {
    queryType = new URLSearchParams(window.location.hash.slice(window.location.hash.indexOf("?") + 1)).get("type");
  }
  if (queryType) applyConsultType(queryType);

  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      const hashIdx = href ? href.indexOf("#") : -1;
      if (hashIdx === -1) return;
      const hashWithQuery = href.slice(hashIdx);
      const qIdx = hashWithQuery.indexOf("?");
      const hash = qIdx === -1 ? hashWithQuery : hashWithQuery.slice(0, qIdx);
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      if (qIdx !== -1) {
        const params = new URLSearchParams(hashWithQuery.slice(qIdx + 1));
        const linkType = params.get("type");
        if (linkType) applyConsultType(linkType);
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", hash);
      }
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-lead-form]").forEach((form) => {
    if (!queryType && form.dataset.defaultType) {
      const select = form.querySelector('select[name="type"]');
      if (select && !select.value) {
        const match = Array.from(select.options).find((opt) => opt.value === form.dataset.defaultType || opt.textContent.trim() === form.dataset.defaultType);
        if (match) select.value = match.value;
      }
    }
    const submittedAt = form.querySelector('input[name="submitted_at"]');
    if (submittedAt) {
      submittedAt.value = new Date().toISOString();
    }

    const result = ensureFormResult(form);
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton ? (submitButton.textContent || "").trim() : "상담신청";

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const data = Object.fromEntries(new FormData(form).entries());
      if (data.company_website) {
        return;
      }

      const invalid = firstInvalidField(form, data);
      if (invalid) {
        const message = clientValidationMessage(invalid);
        showResult(result, message, "error");
        showFeedbackModal("입력 확인", message, "error");
        invalid.focus();
        return;
      }

      const last = readLastSubmit();
      const now = Date.now();
      if (now - last < submitThrottleMs) {
        const message = "연속 메일 접수는 1분 뒤 다시 시도해 주세요.";
        showResult(result, message, "error");
        showFeedbackModal("접수 제한", message, "error");
        return;
      }

      const endpoint = form.dataset.endpoint || window.JAUCTION_LEAD_ENDPOINT || "";
      if (!endpoint) {
        const message = "상담 신청 전송 경로가 준비되지 않았습니다. 관리자에게 문의해 주세요.";
        showResult(result, message, "error");
        showFeedbackModal("전송 실패", message, "error");
        setSubmitting(submitButton, false, originalButtonText);
        return;
      }

      setSubmitting(submitButton, true, "메일 전송 중");
      showResult(result, "상담신청 메일을 전송하고 있습니다.", "pending", false);

      try {
        const response = await fetchWithTimeout(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json; charset=utf-8" },
          body: JSON.stringify({ ...data, submitted_at: new Date().toISOString(), source: location.href }),
        }, submitTimeoutMs);
        const rawText = await response.text();
        const payload = parsePayload(rawText);

        if (response.ok) {
          if (payload.notification_status === "sent") {
            const suffix = payload.id ? " 접수번호: " + payload.id : "";
            writeLastSubmit(Date.now());
            const message = "접수가 완료되었습니다. 담당자가 검토 후 연락드리겠습니다." + suffix;
            showResult(result, message, "success");
            showFeedbackModal("상담 접수 완료", message, "success");
            form.reset();
            if (submittedAt) {
              submittedAt.value = new Date().toISOString();
            }
            return;
          }

          const message = mailFailureMessage(payload);
          showResult(result, message, "error");
          showFeedbackModal("메일 발송 실패", message, "error");
          return;
        }

        const message = serverErrorMessage(payload.error, response.status, response.statusText);
        showResult(result, message, "error");
        showFeedbackModal("전송 실패", message, "error");
      } catch (error) {
        const message = requestErrorMessage(error);
        showResult(result, message, "error");
        showFeedbackModal("전송 실패", message, "error");
      } finally {
        setSubmitting(submitButton, false, originalButtonText);
      }
    });
  });
});

function ensureFormResult(form) {
  let result = form.querySelector(".form-result");
  if (result) return result;
  result = document.createElement("div");
  result.className = "form-result";
  result.setAttribute("role", "status");
  result.setAttribute("aria-live", "polite");
  result.setAttribute("tabindex", "-1");
  result.hidden = true;
  form.appendChild(result);
  return result;
}

function parsePayload(rawText) {
  if (!rawText) return {};
  try {
    return JSON.parse(rawText);
  } catch {
    return {
      error: "invalid_response",
      response_text: String(rawText).slice(0, 200),
    };
  }
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

function requestErrorMessage(error) {
  if (error && error.name === "AbortError") {
    return "서버 응답이 지연되어 상담신청 메일 전송을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.";
  }
  const rawError = error instanceof Error ? error.message : String(error || "");
  return \`네트워크 오류로 상담신청 메일 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.\${rawError ? " " + rawError : ""}\`;
}

function readLastSubmit() {
  try {
    return Number(window.localStorage.getItem("jauction_last_submit") || "0");
  } catch {
    return 0;
  }
}

function writeLastSubmit(value) {
  try {
    window.localStorage.setItem("jauction_last_submit", String(value));
  } catch {
    // Some privacy modes block localStorage. Submission has already succeeded.
  }
}

function clientValidationMessage(input) {
  if (!input) return "입력값을 다시 확인해 주세요.";
  if (input.name === "name") return "이름을 입력해 주세요.";
  if (input.name === "phone") return "연락처는 숫자, +, -, 공백, 괄호만 입력해 주세요. 예: 01012345678";
  if (input.name === "email") return "이메일 형식을 확인해 주세요. 예: name@example.com";
  if (input.name === "type") return "상담 유형을 선택해 주세요.";
  if (input.name === "case_or_address") return "주소 또는 사건번호를 입력해 주세요.";
  if (input.name === "privacy_agree") return "개인정보 수집·이용 동의를 체크해 주세요.";
  return "입력값을 확인해 주세요.";
}

function firstInvalidField(form, data) {
  const phonePattern = /^[0-9+\\-\\s().]{8,30}$/;
  const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!String(data.name || "").trim()) return form.elements.name;
  if (!phonePattern.test(String(data.phone || "").trim())) return form.elements.phone;
  if (data.email && !emailPattern.test(String(data.email || "").trim())) return form.elements.email;
  if (!String(data.type || "").trim()) return form.elements.type;
  if (!String(data.case_or_address || "").trim()) return form.elements.case_or_address;
  if (!data.privacy_agree) return form.elements.privacy_agree;
  return null;
}

function serverErrorMessage(error, status, statusText) {
  const details = status ? \` (HTTP \${status} \${statusText || ""})\` : "";
  const map = {
    phone_invalid: "연락처는 숫자, +, -, 공백, 괄호만 입력해 주세요. 예: 01012345678",
    email_invalid: "이메일 형식을 확인해 주세요. 예: name@example.com",
    privacy_required: "개인정보 수집·이용 동의가 필요합니다.",
    rate_limited: "상담 접수는 1분 뒤에 다시 시도해 주세요.",
    case_or_address_required: "주소 또는 사건번호를 입력해 주세요.",
    name_required: "이름을 입력해 주세요.",
    type_required: "상담 유형을 선택해 주세요.",
    origin_not_allowed: "요청 출처가 허용되지 않습니다. 도메인 설정을 확인해 주세요.",
    invalid_json: "응답 형식이 올바르지 않아 접수 결과를 읽을 수 없습니다.",
    payload_too_large: "입력 정보가 너무 커서 접수를 완료할 수 없습니다.",
    invalid_response: "서버 응답 형식이 유효하지 않습니다.",
  }[error] || "상담신청 전송에 실패했습니다. 입력 내용을 확인한 뒤 다시 시도해 주세요.";
  return \`\${map}\${details}\`;
}

function mailFailureMessage(payload) {
  const receipt = payload && payload.id ? " 접수번호: " + payload.id + "." : "";
  const status = notificationStatusLabel(payload && payload.notification_status);
  const channel = payload && payload.notification_channel ? \` 메일 발송 경로: \${payload.notification_channel}.\` : "";
  const reason = payload && payload.notification_error ? \` 사유: \${payload.notification_error}.\` : "";
  return (
    "상담 접수는 저장되었지만 메일 발송이 완료되지 않았습니다." +
    receipt +
    \` 상태: \${status}.\` +
    channel +
    reason +
    " 관리자 화면에서 접수 내용을 확인해 주세요."
  );
}

function notificationStatusLabel(status) {
  return {
    not_configured: "메일 발송 미설정",
    failed: "메일 발송 실패",
    partial_failed: "일부 메일 발송 실패",
    unknown: "메일 상태 미확인",
  }[status] || "메일 상태 미확인";
}

function showResult(target, message, state = "info", shouldFocus = true) {
  if (!target) return;
  target.hidden = false;
  target.dataset.state = state;
  target.innerHTML = "";
  const p = document.createElement("p");
  p.textContent = message;
  target.appendChild(p);
  if (shouldFocus) {
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.focus({ preventScroll: true });
  }
}

function showFeedbackModal(title, message, state = "info") {
  const modal = feedbackModal();
  modal.root.hidden = false;
  modal.root.dataset.state = state;
  modal.icon.textContent = state === "success" ? "✓" : "!";
  modal.title.textContent = title;
  modal.message.textContent = message;
  requestAnimationFrame(() => {
    modal.panel.focus({ preventScroll: true });
  });
}

function hideFeedbackModal() {
  const modal = document.querySelector("[data-feedback-modal]");
  if (!modal) return;
  modal.hidden = true;
}

function feedbackModal() {
  let root = document.querySelector("[data-feedback-modal]");
  if (!root) {
    root = document.createElement("div");
    root.className = "feedback-modal";
    root.dataset.feedbackModal = "";
    root.hidden = true;
    root.innerHTML = [
      '<div class="feedback-modal-panel" role="dialog" aria-modal="true" aria-labelledby="feedback-modal-title" tabindex="-1">',
      '<button class="feedback-modal-close" type="button" aria-label="닫기">×</button>',
      '<div class="feedback-modal-icon" aria-hidden="true">!</div>',
      '<h2 id="feedback-modal-title"></h2>',
      '<p data-feedback-modal-message></p>',
      '<div class="feedback-modal-actions"><button class="btn btn-primary" type="button" data-feedback-modal-confirm>확인</button></div>',
      "</div>",
    ].join("");
    root.addEventListener("click", (event) => {
      if (event.target === root || event.target.closest("[data-feedback-modal-confirm]") || event.target.closest(".feedback-modal-close")) {
        hideFeedbackModal();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") hideFeedbackModal();
    });
    document.body.appendChild(root);
  }
  return {
    root,
    panel: root.querySelector(".feedback-modal-panel"),
    icon: root.querySelector(".feedback-modal-icon"),
    title: root.querySelector("#feedback-modal-title"),
    message: root.querySelector("[data-feedback-modal-message]"),
  };
}

function setSubmitting(button, submitting, label) {
  if (!button) return;
  button.disabled = submitting;
  button.setAttribute("aria-busy", submitting ? "true" : "false");
  if (!submitting && label) {
    button.innerHTML = '<i data-lucide="send"></i><span>' + label + "</span>";
  } else if (submitting) {
    button.innerHTML = '<i data-lucide="loader-circle"></i><span>' + label + "</span>";
  }
  if (window.lucide) {
    window.lucide.createIcons();
  }
}
`;
}

function collectPublicHtmlUrls() {
  const urls = [];
  const skippedDirs = new Set([".git", "node_modules", "tools", "scripts", "content", "prompts", "wordpress", "wordpress-theme", "workers", "ops", "templates"]);
  const visit = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (skippedDirs.has(entry.name)) continue;
        const relDir = path.relative(root, fullPath).replaceAll(path.sep, "/");
        if (relDir === "blog/category") continue;
        visit(fullPath);
        continue;
      }
      if (!entry.isFile() || entry.name !== "index.html") continue;
      const relative = path.relative(root, fullPath).replaceAll(path.sep, "/");
      urls.push(relative === "index.html" ? "/" : `/${relative.replace(/index\.html$/, "")}`);
    }
  };
  visit(root);
  return Array.from(new Set(urls)).sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    return a.localeCompare(b);
  });
}

function readPublishedBlogPostsForLlms() {
  const dir = path.join(root, "content", "blog-posts");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(fs.readFileSync(path.join(dir, name), "utf8")))
    .sort((a, b) => String(b.publishedAt || "").localeCompare(String(a.publishedAt || "")));
}

function sitemapMeta(url) {
  if (url === "/") return { changefreq: "weekly", priority: "1.0" };
  if (url === "/blog/") return { changefreq: "daily", priority: "0.8" };
  if (url.startsWith("/blog/")) return { changefreq: "weekly", priority: "0.7" };
  if (url.startsWith("/guide/")) return { changefreq: "weekly", priority: "0.7" };
  if (url.startsWith("/areas/")) return { changefreq: "weekly", priority: "0.7" };
  if (url.startsWith("/services/")) return { changefreq: "monthly", priority: "0.8" };
  return { changefreq: "monthly", priority: "0.8" };
}

function seoFiles() {
  const urls = collectPublicHtmlUrls();
  const blogPosts = readPublishedBlogPostsForLlms();
  write("robots.txt", `
User-agent: *
Allow: /
Disallow: /.github/
Disallow: /content/
Disallow: /ops/
Disallow: /prompts/
Disallow: /scripts/
Disallow: /tools/
Disallow: /workers/
Disallow: /wordpress/
Disallow: /README.md

User-agent: Yeti
Allow: /

User-agent: Googlebot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: GPTBot
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`);
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => {
  const meta = sitemapMeta(url);
  return `  <url>
    <loc>${siteUrl}${url}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>${meta.changefreq}</changefreq>
    <priority>${meta.priority}</priority>
  </url>`;
}).join("\n")}
</urlset>`);

  const llmsLines = [
    `# ${brand}`,
    "",
    `> 공유물 지분 매입, 지분경매 사건 검토, 상속 지분, 토지·임야 지분, 상가·건물 지분, 연락 두절 공유자 문제를 공적장부 기준으로 1차 검토하는 정적 안내 사이트입니다.`,
    "",
    `- 대표 주소: ${siteUrl}/`,
    `- 대표 상담 전화: ${phone}`,
    `- 상담 접수 폼: ${siteUrl}/#consult`,
    `- RSS 피드: ${siteUrl}/rss.xml`,
    "",
    "## 주요 서비스",
    ...services.map((s) => `- [${s.title}](${siteUrl}/services/${s.slug}/): ${s.desc}`),
    "",
    "## 핵심 실무 가이드 (블로그)",
    ...blogPosts.map((p) => `- [${p.h1 || p.title}](${siteUrl}/${p.slug}/): ${p.description}`),
    "",
    "## 자주 묻는 질문",
    ...faqItems.map(([q, a]) => `- **${q}** ${a}`),
  ];
  write("llms.txt", llmsLines.join("\n"));

  const llmsFullLines = [
    `# ${brand} — 전체 실무 기준 요약`,
    "",
    `- 공식 도메인: ${siteUrl}/`,
    `- 상담 전화: ${phone}`,
    `- 업데이트 기준일: ${buildDate}`,
    "",
    "## 서비스별 핵심 요약 및 확인 표",
    ...services.flatMap((s) => [
      `### ${s.title} (${siteUrl}/services/${s.slug}/)`,
      s.bluf,
      ...s.points.map((pt, i) => `${i + 1}. ${pt.title}: ${pt.detail}`),
      "",
    ]),
    "## 주요 실무 가이드 요약",
    ...blogPosts.flatMap((p) => [
      `### ${p.h1 || p.title} (${siteUrl}/${p.slug}/)`,
      p.bluf ? p.bluf.answer : p.description,
      ...(p.faqs || []).map((f) => `- Q: ${f.q} / A: ${f.a}`),
      "",
    ]),
  ];
  write("llms-full.txt", llmsFullLines.join("\n"));
}

function docs() {
  write("README.md", `
# Jauction 지분매입 공개 사이트

대표 주소는 \`${siteUrl}/\`입니다. GitHub 주소 \`https://jiggyj744-ctrl.github.io/\`는 백업 공개 주소로 유지합니다.

공유물 지분, 지분경매, 상속 지분, 토지 지분, 상가·건물 지분을 가진 사람이 상담을 남기도록 만든 정적 랜딩 사이트입니다.

## 운영 범위

- 메인 화면: 지분 매도 상담 유도
- 세부 화면: 공유물 지분 매입, 지분경매, 상속 지분, 토지 지분, 공유자 갈등, 상가·건물 지분
- 상담 접수: Cloudflare Worker와 D1에 저장 후 WordPress 메일 브리지로 상담신청 메일 발송
- 관리자 화면: \`https://jauction-lead-api.jiggyj.workers.dev/admin\`
- 검색 등록 자료: \`robots.txt\`, \`sitemap.xml\`

## 주요 파일

- \`index.html\`: 메인 화면
- \`services/*/index.html\`: 세부 상담 화면
- \`faq/index.html\`: 자주 묻는 질문
- \`privacy/index.html\`: 개인정보 안내
- \`assets/styles.css\`: 화면 스타일
- \`assets/main.js\`: 상담신청 메일 접수 화면 동작
- \`workers/lead-api/\`: 상담 저장과 관리자 화면
- \`wordpress/jauction-lead-mail-bridge/\`: WP Mail SMTP 연동용 WordPress 플러그인
- \`tools/verify_site.mjs\`: 로컬 파일 점검
- \`tools/verify_live.mjs\`: 공개 주소 점검

## 상담 관리

관리자 화면과 관리자 명령은 별도 열쇠로 보호합니다. 열쇠 파일은 \`workers/lead-api/.admin-token.local\`에만 두고 GitHub에는 올리지 않습니다.

\`\`\`powershell
node workers/lead-api/scripts/leads.mjs list
node workers/lead-api/scripts/leads.mjs show 1
node workers/lead-api/scripts/leads.mjs update 1 contacted "전화 상담 완료"
node workers/lead-api/scripts/leads.mjs export --limit 100
node workers/lead-api/scripts/leads.mjs notify-config
node workers/lead-api/scripts/leads.mjs notify-test
\`\`\`

## 상담 알림

상담은 D1에 먼저 저장되고, 메일 발송 설정이 준비된 경우에만 알림 상태가 \`sent\`로 바뀝니다. 공개 폼은 서버 응답의 메일 알림 상태를 확인해 상담신청 메일 전송 성공 안내를 표시합니다.

- WordPress 메일 브리지: \`WORDPRESS_WEBHOOK_URL\`, \`WORDPRESS_WEBHOOK_TOKEN\`
- Cloudflare 메일: \`send_email\` 바인딩, \`NOTIFY_EMAIL_FROM\`, \`NOTIFY_EMAIL_TO\`
- Resend 메일: \`RESEND_API_KEY\`, \`NOTIFY_EMAIL_FROM\`, \`NOTIFY_EMAIL_TO\`
- 외부 알림 주소: \`NOTIFY_WEBHOOK_URL\`, 필요 시 \`NOTIFY_WEBHOOK_TOKEN\`

권장 경로는 WordPress 메일 브리지입니다. WordPress에 \`jauction-lead-mail-bridge\` 플러그인을 설치하면 Worker가 \`/wp-json/jauction/v1/lead\`로 상담 내용을 전달하고, 플러그인은 \`wp_mail()\`을 호출합니다. WP Mail SMTP가 이미 설정되어 있으면 그 발송 경로로 메일이 나갑니다.

Cloudflare 메일 발송은 Cloudflare Email Service에 등록된 발신 도메인 주소에서만 성공합니다. 무료 \`github.io\` 또는 \`pages.dev\` 주소만으로는 발신자 도메인 인증을 완료할 수 없습니다.

## 검색 등록

Google Search Console과 Naver Search Advisor에는 대표 주소 \`${siteUrl}/\`를 등록합니다.

확인 태그나 확인 파일을 받으면 아래 도구로 반영합니다.

\`\`\`powershell
node tools/apply_search_verification.mjs --google-meta "구글에서 받은 content 값"
node tools/apply_search_verification.mjs --naver-meta "네이버에서 받은 content 값"
\`\`\`

잘못 넣었으면 아래처럼 비웁니다.

\`\`\`powershell
node tools/apply_search_verification.mjs --clear
\`\`\`

## 점검

\`\`\`powershell
node tools/verify_site.mjs
node tools/verify_live.mjs
\`\`\`
`);
}

function cleanLegacyVerificationFiles() {
  const keep = new Set(
    [readSearchVerification().googleFile?.name, readSearchVerification().naverFile?.name]
      .filter(Boolean),
  );
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const lower = entry.name.toLowerCase();
    if (keep.has(entry.name)) continue;
    if (
      lower.startsWith("google") && lower.endsWith(".html") ||
      lower.startsWith("naver") && lower.endsWith(".html")
    ) {
      fs.unlinkSync(path.join(root, entry.name));
    }
  }
}

function readSearchVerification() {
  if (!fs.existsSync(verificationConfigPath)) {
    return {};
  }
  try {
    return JSON.parse(fs.readFileSync(verificationConfigPath, "utf8"));
  } catch {
    return {};
  }
}

function applySearchVerification() {
  const config = readSearchVerification();
  const block = searchVerificationBlock(config);
  for (const file of findHtmlFiles(root)) {
    let content = fs.readFileSync(file, "utf8");
    content = content.replace(/\n?\s*<!-- search-verification:start -->[\s\S]*?<!-- search-verification:end -->\n?/g, "\n");
    if (block && content.includes("</head>")) {
      content = content.replace("</head>", `${block}\n</head>`);
    }
    fs.writeFileSync(file, content, "utf8");
  }
  writeVerificationFile(config.googleFile);
  writeVerificationFile(config.naverFile);
}

function searchVerificationBlock(config) {
  const lines = [];
  if (config.googleMeta) {
    lines.push(`<meta name="google-site-verification" content="${escapeHtml(config.googleMeta)}">`);
  }
  if (config.naverMeta) {
    lines.push(`<meta name="naver-site-verification" content="${escapeHtml(config.naverMeta)}">`);
  }
  if (!lines.length) return "";
  return [
    "  <!-- search-verification:start -->",
    ...lines.map((line) => `  ${line}`),
    "  <!-- search-verification:end -->",
  ].join("\n");
}

function writeVerificationFile(record) {
  if (!record?.name) return;
  const safeName = path.basename(record.name);
  if (safeName !== record.name || !/^[a-z0-9._-]+\.html$/i.test(safeName)) return;
  fs.writeFileSync(path.join(root, safeName), `${record.content || ""}\n`, "utf8");
}

function findHtmlFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === ".wrangler" || entry.name === "workers") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...findHtmlFiles(full));
    } else if (entry.name.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

cleanLegacyVerificationFiles();
assets();
homePage();
services.forEach(servicePage);
faqPage();
privacyPage();
notFoundPage();
seoFiles();
docs();
applySearchVerification();

console.log(`Built ${brand} static site at ${root}`);
