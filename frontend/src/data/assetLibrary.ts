export interface AssetItem {
  id: string;
  sourceFolder: string;
  originalFilename: string;
  sectionCategory: string;
  path: string;
  mobilePath?: string;
  label: string;
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape' | 'square';
  bytes: number;
}

export const ASSET_LIBRARY: AssetItem[] = [
  {
    "id": "overview/campus-overview-desktop.webp",
    "sourceFolder": "Overview",
    "originalFilename": "IMG_1613.JPG",
    "sectionCategory": "overview",
    "path": "/images/overview/campus-overview-desktop.webp",
    "mobilePath": "/images/overview/campus-overview-mobile.jpg",
    "width": 1400,
    "height": 1050,
    "orientation": "landscape",
    "bytes": 89448,
    "label": "Dr. P. Arjun — Campus & Academic Overview"
  },
  {
    "id": "about/faculty-profile-portrait.webp",
    "sourceFolder": "About",
    "originalFilename": "dr-arjun-portrait.png",
    "sectionCategory": "about",
    "path": "/images/about/faculty-profile-portrait.webp",
    "width": 551,
    "height": 709,
    "orientation": "portrait",
    "bytes": 68784,
    "label": "Dr. P. Arjun — Official Faculty Portrait"
  },
  {
    "id": "qualifications/doctoral-convocation.webp",
    "sourceFolder": "Academic Qualifications",
    "originalFilename": "DSC_7113.JPG",
    "sectionCategory": "qualifications",
    "path": "/images/qualifications/doctoral-convocation.webp",
    "mobilePath": "/images/qualifications/convocation-mobile.jpg",
    "width": 930,
    "height": 1400,
    "orientation": "portrait",
    "bytes": 149244,
    "label": "Academic Qualification Ceremony & Convocation"
  },
  {
    "id": "qualifications/academic-recognition-stage.webp",
    "sourceFolder": "Academic Qualifications",
    "originalFilename": "MH5D4180.JPG",
    "sectionCategory": "qualifications",
    "path": "/images/qualifications/academic-recognition-stage.webp",
    "mobilePath": "/images/qualifications/convocation-mobile-crop.jpg",
    "width": 1400,
    "height": 933,
    "orientation": "landscape",
    "bytes": 198736,
    "label": "Doctoral & Academic Recognition Stage"
  },
  {
    "id": "research/research-presentation-feature.jpg",
    "sourceFolder": "Research",
    "originalFilename": "reserach _finger.jpg",
    "sectionCategory": "research",
    "path": "/images/research/research-presentation-feature.jpg",
    "mobilePath": "/images/research/research-presentation-mobile-crop.jpg",
    "width": 1031,
    "height": 870,
    "orientation": "landscape",
    "bytes": 140476,
    "label": "Research Presentation at NIAS IISc Bengaluru"
  },
  {
    "id": "research/computer-vision-colloquium.webp",
    "sourceFolder": "Research",
    "originalFilename": "IMG-20180308-WA0003.jpg",
    "sectionCategory": "research",
    "path": "/images/research/computer-vision-colloquium.webp",
    "width": 1280,
    "height": 960,
    "orientation": "landscape",
    "bytes": 86668,
    "label": "Research Colloquium & Computer Vision Exchange"
  },
  {
    "id": "achievements/award-felicitation.webp",
    "sourceFolder": "Achievements",
    "originalFilename": "DSC_0234.JPG",
    "sectionCategory": "achievements",
    "path": "/images/achievements/award-felicitation.webp",
    "mobilePath": "/images/achievements/award-felicitation-mobile-crop.jpg",
    "width": 1200,
    "height": 800,
    "orientation": "landscape",
    "bytes": 143952,
    "label": "Academic Honour & Award Felicitation"
  },
  {
    "id": "achievements/conference-award-presentation.webp",
    "sourceFolder": "Achievements",
    "originalFilename": "DSC_4290.jpg",
    "sectionCategory": "achievements",
    "path": "/images/achievements/conference-award-presentation.webp",
    "mobilePath": "/images/achievements/conference-award-mobile-crop.jpg",
    "width": 1400,
    "height": 933,
    "orientation": "landscape",
    "bytes": 130846,
    "label": "Conference Distinction & Stage Presentation"
  },
  {
    "id": "achievements/naan-mudhalvan-spoc-certificate.webp",
    "sourceFolder": "Achievements",
    "originalFilename": "NM SPOC Recognition Certificate.png",
    "sectionCategory": "achievements",
    "path": "/images/achievements/naan-mudhalvan-spoc-certificate.webp",
    "mobilePath": "/images/achievements/naan-mudhalvan-certificate-mobile-crop.jpg",
    "width": 1400,
    "height": 933,
    "orientation": "landscape",
    "bytes": 92858,
    "label": "Naan Mudhalvan SPOC Certificate of Recognition"
  },
  {
    "id": "workshops/faculty-development-workshop.webp",
    "sourceFolder": "Workshops",
    "originalFilename": "DSC00020.JPG",
    "sectionCategory": "workshops",
    "path": "/images/workshops/faculty-development-workshop.webp",
    "mobilePath": "/images/workshops/faculty-development-workshop-mobile-crop.jpg",
    "width": 1400,
    "height": 1050,
    "orientation": "landscape",
    "bytes": 126232,
    "label": "Faculty Development & Technical Workshop Session"
  },
  {
    "id": "workshops/hands-on-seminar-workshop.webp",
    "sourceFolder": "Workshops",
    "originalFilename": "GD_01351.JPG",
    "sectionCategory": "workshops",
    "path": "/images/workshops/hands-on-seminar-workshop.webp",
    "mobilePath": "/images/workshops/hands-on-seminar-mobile-crop.jpg",
    "width": 1400,
    "height": 934,
    "orientation": "landscape",
    "bytes": 133316,
    "label": "Hands-on Seminar & Workshop Engagement"
  },
  {
    "id": "publications/research-publication-documentation.webp",
    "sourceFolder": "Publications",
    "originalFilename": "WhatsApp Image 2023-07-11 at 4.03.27 PM.jpeg",
    "sectionCategory": "publications",
    "path": "/images/publications/research-publication-documentation.webp",
    "mobilePath": "/images/publications/research-presentation-mobile-crop.jpg",
    "width": 933,
    "height": 1400,
    "orientation": "portrait",
    "bytes": 100608,
    "label": "Scholarly Publication & Research Documentation"
  },
  {
    "id": "publications/conference-paper-presentation.webp",
    "sourceFolder": "Publications",
    "originalFilename": "_DSS0855_resize.JPG",
    "sectionCategory": "publications",
    "path": "/images/publications/conference-paper-presentation.webp",
    "mobilePath": "/images/publications/conference-paper-mobile-crop.jpg",
    "width": 1400,
    "height": 933,
    "orientation": "landscape",
    "bytes": 105294,
    "label": "Conference Paper Presentation & Proceedings"
  },
  {
    "id": "responsibilities/institutional-leadership.webp",
    "sourceFolder": "Institutional Responsibilities",
    "originalFilename": "100_8475.JPG",
    "sectionCategory": "responsibilities",
    "path": "/images/responsibilities/institutional-leadership.webp",
    "width": 1400,
    "height": 1050,
    "orientation": "landscape",
    "bytes": 123412,
    "label": "Institutional Leadership & Academic Coordination"
  },
  {
    "id": "responsibilities/governance-address.webp",
    "sourceFolder": "Institutional Responsibilities",
    "originalFilename": "DSC_5760.JPG",
    "sectionCategory": "responsibilities",
    "path": "/images/responsibilities/governance-address.webp",
    "width": 1400,
    "height": 930,
    "orientation": "landscape",
    "bytes": 116420,
    "label": "University Committee & Governance Address"
  },
  {
    "id": "responsibilities/academic-event-coordination.webp",
    "sourceFolder": "Institutional Responsibilities",
    "originalFilename": "DSC_5776.JPG",
    "sectionCategory": "responsibilities",
    "path": "/images/responsibilities/academic-event-coordination.webp",
    "width": 1400,
    "height": 930,
    "orientation": "landscape",
    "bytes": 120712,
    "label": "Academic Administration & Event Coordination"
  },
  {
    "id": "other/computer-science-python-coding.webp",
    "sourceFolder": "Other",
    "originalFilename": "Coding __ Computer science aesthetic __ Python.jpg",
    "sectionCategory": "other",
    "path": "/images/other/computer-science-python-coding.webp",
    "width": 736,
    "height": 1007,
    "orientation": "portrait",
    "bytes": 79390,
    "label": "Computer Science & Python Systems Practice"
  },
  {
    "id": "other/academic-event-faculty-engagement.webp",
    "sourceFolder": "Other",
    "originalFilename": "IMG-20180922-WA0016.jpg",
    "sectionCategory": "other",
    "path": "/images/other/academic-event-faculty-engagement.webp",
    "width": 853,
    "height": 1280,
    "orientation": "portrait",
    "bytes": 33452,
    "label": "Academic Event & Faculty Engagement"
  },
  {
    "id": "other/neutral-books-reference-stack.webp",
    "sourceFolder": "Other",
    "originalFilename": "Pilha de livros de tons neutros - Copy.jpg",
    "sectionCategory": "other",
    "path": "/images/other/neutral-books-reference-stack.webp",
    "width": 736,
    "height": 1104,
    "orientation": "portrait",
    "bytes": 18862,
    "label": "Scholarly Reading & Reference Collection"
  },
  {
    "id": "other/faculty-keynote-symposium.webp",
    "sourceFolder": "Other",
    "originalFilename": "_DSS0873_resize.JPG",
    "sectionCategory": "other",
    "path": "/images/other/faculty-keynote-symposium.webp",
    "width": 1400,
    "height": 933,
    "orientation": "landscape",
    "bytes": 120540,
    "label": "Faculty Keynote & Symposium Interaction"
  },
  {
    "id": "other/academic-reading-templates.webp",
    "sourceFolder": "Other",
    "originalFilename": "books  reading  templates.jpg",
    "sectionCategory": "other",
    "path": "/images/other/academic-reading-templates.webp",
    "width": 720,
    "height": 1280,
    "orientation": "portrait",
    "bytes": 39600,
    "label": "Literature Review & Curriculum Preparation"
  },
  {
    "id": "other/algorithm-research-study.webp",
    "sourceFolder": "Other",
    "originalFilename": "download (1).jpg",
    "sectionCategory": "other",
    "path": "/images/other/algorithm-research-study.webp",
    "width": 735,
    "height": 1103,
    "orientation": "portrait",
    "bytes": 162024,
    "label": "Computing Research & Algorithm Study"
  },
  {
    "id": "other/university-library-research.webp",
    "sourceFolder": "Other",
    "originalFilename": "pexels-brongkie-brongkie-1110675817-20768737 - Copy.jpg",
    "sectionCategory": "other",
    "path": "/images/other/university-library-research.webp",
    "width": 931,
    "height": 1400,
    "orientation": "portrait",
    "bytes": 67046,
    "label": "University Library & Archival Research"
  },
  {
    "id": "other/computing-lab-research.webp",
    "sourceFolder": "Other",
    "originalFilename": "pexels-cottonbro-6565248 - Copy.jpg",
    "sectionCategory": "other",
    "path": "/images/other/computing-lab-research.webp",
    "width": 933,
    "height": 1400,
    "orientation": "portrait",
    "bytes": 57720,
    "label": "Computing Laboratory & Experimental Research"
  }
];

export function getAssetsByCategory(category: string): AssetItem[] {
  return ASSET_LIBRARY.filter((a) => a.sectionCategory === category);
}
