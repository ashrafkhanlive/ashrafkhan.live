import type { Locale, PageMetaData, ProjectItem } from '@/types/portfolio';

export const PROJECTS_PAGE_COPY: Record<Locale, { title: string; subtitle: string; meta: PageMetaData }> = {
  en: {
    title: 'Featured Projects',
    subtitle: 'A curated selection of projects I have worked on, showcasing my skills in web development.',
    meta: {
  "title": "Projects | Ashraf Khan",
  "description": "Browse Ashraf Khan's featured web projects, from Java & Spring Boot full-stack applications to React, Next.js, and AI-powered web platforms, with stacks, demos, and case studies.",
  "keywords": "ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
  "canonical": "https://ashrafkhan.live/projects",
  "ogTitle": "Projects",
  "ogDescription": "Browse Ashraf Khan's featured web projects, from Java & Spring Boot full-stack applications to React, Next.js, and AI-powered web platforms, with stacks, demos, and case studies.",
  "ogImage": "https://ashrafkhan.live/assets/og/og-main.jpg",
  "ogImageAlt": "Ashraf Khan",
  "ogType": "website",
  "headJsonLd": [
    "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
  ],
  "mainJsonLd": [
    "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"CollectionPage\",\"@id\":\"https://ashrafkhan.live/projects#webpage\",\"url\":\"https://ashrafkhan.live/projects\",\"name\":\"Projects\",\"description\":\"Browse Ashraf Khan's featured web projects, from Java & Spring Boot full-stack applications to React, Next.js, and AI-powered web platforms, with stacks, demos, and case studies.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/projects#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/projects#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://ashrafkhan.live\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Projects\",\"item\":\"https://ashrafkhan.live/projects\"}]}]}"
  ]
}
  },
  ar: {
    title: 'المشاريع المميزة',
    subtitle: 'مجموعة مختارة من المشاريع التي عملت عليها، تعكس مهاراتي في تطوير الويب.',
    meta: {
  "title": "المشاريع | أشرف خان",
  "description": "تصفّح مشاريع أشرف خان المميزة، من تطبيقات Java وSpring Boot المتكاملة إلى منصات React وNext.js والذكاء الاصطناعي، مع التقنيات والعروض الحية ودراسات الحالة.",
  "keywords": "ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
  "canonical": "https://ashrafkhan.live/ar/projects",
  "ogTitle": "المشاريع",
  "ogDescription": "تصفّح مشاريع أشرف خان المميزة، من تطبيقات Java وSpring Boot المتكاملة إلى منصات React وNext.js والذكاء الاصطناعي، مع التقنيات والعروض الحية ودراسات الحالة.",
  "ogImage": "https://ashrafkhan.live/assets/og/og-main.jpg",
  "ogImageAlt": "أشرف خان",
  "ogType": "website",
  "headJsonLd": [
    "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"أشرف خان\",\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\",\"أشرف خان\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
  ],
  "mainJsonLd": [
    "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"CollectionPage\",\"@id\":\"https://ashrafkhan.live/ar/projects#webpage\",\"url\":\"https://ashrafkhan.live/ar/projects\",\"name\":\"المشاريع\",\"description\":\"تصفّح مشاريع أشرف خان المميزة، من تطبيقات Java وSpring Boot المتكاملة إلى منصات React وNext.js والذكاء الاصطناعي، مع التقنيات والعروض الحية ودراسات الحالة.\",\"inLanguage\":\"ar\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/ar/projects#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/ar/projects#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://ashrafkhan.live/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المشاريع\",\"item\":\"https://ashrafkhan.live/ar/projects\"}]}]}"
  ]
}
  },
};

export const PROJECTS_DATA: Record<Locale, ProjectItem[]> = {
  "en": [
    {
      "slug": "foodhub",
      "title": "FoodHub",
      "shortDescription": "A modern, fully responsive food ordering and restaurant management platform...",
      "fullDescription": "A modern, fully responsive food ordering and restaurant management platform, designed and built from scratch: a full-stack application featuring customer ordering, restaurant management, secure authentication, and admin dashboards, powered by Java 21, Spring Boot, React.js, and MySQL.",
      "featured": true,
      "featuredLabel": "Featured",
      "hoverLabel": "View Project",
      "backLabel": "Back to Projects",
      "chip": {
        "sectionLabel": "Career",
        "href": "/career",
        "prefix": "Built during",
        "label": "Tap Academy"
      },
      "techStackLabel": "Tech Stack",
      "techIcons": [
        {
          "name": "Java",
          "colorClass": "text-red-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639\"></path>"
          }
        },
        {
          "name": "HTML5",
          "colorClass": "text-orange-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"></path>"
          }
        },
        {
          "name": "CSS3",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63\"></path>"
          }
        },
        {
          "name": "JavaScript",
          "colorClass": "text-yellow-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"></path>"
          }
        },
        {
          "name": "MySQL",
          "colorClass": "text-cyan-700",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z\"></path>"
          }
        },
        {
          "name": "BCrypt",
          "colorClass": "text-emerald-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "none",
            "stroke": "currentColor",
            "strokeWidth": "2",
            "strokeLinecap": "round",
            "strokeLinejoin": "round",
            "innerHtml": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path><path d=\"m9 12 2 2 4-4\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/Food-Hub",
      "sourceLabel": "Source Code",
      "privateSourceLabel": null,
      "demoUrl": "https://food-hub-ozgb.onrender.com/",
      "demoLabel": "Live Demo",
      "cta": {
        "prompt": "Need something like this?",
        "linkLabel": "Tell me about your project",
        "href": "/contact?intent=project&project=foodhub"
      },
      "screenshots": [
        {
          "src": "/assets/projects/besterra-group/1.webp?v=2",
          "alt": "FoodHub: screenshot 1 of 3"
        },
        {
          "src": "/assets/projects/besterra-group/2.webp?v=2",
          "alt": "FoodHub: screenshot 2 of 3"
        },
        {
          "src": "/assets/projects/besterra-group/3.webp?v=2",
          "alt": "FoodHub: screenshot 3 of 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "Project Overview"
        },
        {
          "type": "paragraph",
          "html": "FoodHub is a complete, full-stack online food ordering platform designed and developed from scratch using Java Web technologies. The platform provides a seamless food ordering experience where customers can explore food items, search menus, manage shopping carts, place orders, and track their order history."
        },
        {
          "type": "paragraph",
          "html": "The application includes two dedicated interfaces: a customer-facing food ordering platform and an administrator dashboard for managing food items, categories, users, and orders."
        },
        {
          "type": "paragraph",
          "html": "I designed and developed FoodHub with a focus on clean architecture, secure authentication, database management, and essential e-commerce functionality. Built using Java 17, Jakarta Servlet/JSP, JDBC, and MySQL, the application demonstrates core Java Web development concepts without relying on Spring Boot or Hibernate."
        },
        {
          "type": "heading",
          "text": "Key Features"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Customer Experience:</strong> Registration, login, food browsing, popular dishes, category browsing, and detailed food pages.",
            "<strong class=\"text-foreground font-semibold\">Smart Menu:</strong> Search functionality, category filtering, vegetarian-only filtering, and price/rating sorting.",
            "<strong class=\"text-foreground font-semibold\">Shopping Cart:</strong> Add items, update quantities, remove products, and clear the cart.",
            "<strong class=\"text-foreground font-semibold\">Checkout &amp; Payments:</strong> Delivery details, Cash on Delivery, and mock UPI/Card payment gateway.",
            "<strong class=\"text-foreground font-semibold\">Wishlist &amp; Favorites:</strong> Save favorite food items and manage a dedicated favorites list.",
            "<strong class=\"text-foreground font-semibold\">Order Management:</strong> Order placement, order history, and detailed order tracking.",
            "<strong class=\"text-foreground font-semibold\">User Profile:</strong> Update personal information, phone number, and delivery address.",
            "<strong class=\"text-foreground font-semibold\">Admin Dashboard:</strong> Dashboard statistics covering users, food items, categories, orders, and revenue.",
            "<strong class=\"text-foreground font-semibold\">Food Management:</strong> Add, view, search, edit, delete, and manage food availability.",
            "<strong class=\"text-foreground font-semibold\">Category Management:</strong> Create, update, and safely delete food categories.",
            "<strong class=\"text-foreground font-semibold\">Order Administration:</strong> View orders, filter by status, and update order statuses.",
            "<strong class=\"text-foreground font-semibold\">User Administration:</strong> Search users and enable or disable customer accounts."
          ]
        },
        {
          "type": "heading",
          "text": "Technical Highlights"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Java Web Architecture:</strong> Developed using Java 17, Jakarta Servlets 6.0, JSP 3.1, and JSTL 3.0.",
            "<strong class=\"text-foreground font-semibold\">Database Integration:</strong> MySQL database with JDBC and MySQL Connector/J for reliable data operations.",
            "<strong class=\"text-foreground font-semibold\">Secure Authentication:</strong> BCrypt password hashing using jBCrypt 0.4.",
            "<strong class=\"text-foreground font-semibold\">Application Security:</strong> CSRF protection, session fixation protection, authentication filters, and resource ownership verification.",
            "<strong class=\"text-foreground font-semibold\">SQL Injection Prevention:</strong> Used PreparedStatement for database operations.",
            "<strong class=\"text-foreground font-semibold\">XSS Protection:</strong> Implemented JSTL c:out for safely displaying user-generated content.",
            "<strong class=\"text-foreground font-semibold\">Session Management:</strong> Secure customer and administrator session handling.",
            "<strong class=\"text-foreground font-semibold\">Error Handling:</strong> Custom 404, 500, and unauthorized error pages without exposing internal stack traces.",
            "<strong class=\"text-foreground font-semibold\">Deployment:</strong> Packaged as a Fat JAR using Maven Shade Plugin and deployed on Render with Apache Tomcat 10.1.",
            "<strong class=\"text-foreground font-semibold\">Database Hosting:</strong> Aiven MySQL."
          ]
        },
        {
          "type": "heading",
          "text": "My Contributions"
        },
        {
          "type": "list",
          "items": [
            "Designed and developed the FoodHub application from scratch.",
            "Implemented customer registration, login, authentication, and profile management.",
            "Developed food menu browsing, searching, filtering, and sorting functionality.",
            "Built shopping cart, wishlist, checkout, and order management modules.",
            "Integrated MySQL using JDBC and implemented database operations.",
            "Developed a dedicated admin dashboard for managing food, categories, users, and orders.",
            "Implemented BCrypt password hashing, CSRF protection, and secure session management.",
            "Applied SQL injection and XSS prevention techniques.",
            "Configured Maven packaging and deployed the application on Render."
          ]
        },
        {
          "type": "heading",
          "text": "Challenges & Solutions"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Challenge:</strong> Managing customer orders, shopping cart operations, and food inventory while maintaining consistent database records."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Solution:</strong> Implemented structured JDBC database operations, PreparedStatements, and dedicated modules for cart, food, and order management."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Result:</strong> Created a complete food ordering workflow with reliable database interactions and organized application functionality."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Challenge:</strong> Protecting customer information and preventing common web application vulnerabilities."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Solution:</strong> Implemented BCrypt password hashing, CSRF tokens, authentication filters, session rotation, resource ownership verification, and XSS prevention."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Result:</strong> Improved application security and implemented essential security practices for a Java Web application."
        },
        {
          "type": "heading",
          "text": "Tech Stack"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Backend:</strong> Java 17, Jakarta Servlet 6.0, JSP 3.1, JSTL 3.0, JDBC"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> HTML5, CSS3, JavaScript (Vanilla JS)"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Database:</strong> MySQL 8.0+, MySQL Connector/J 9.1.0, Aiven MySQL"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Security:</strong> BCrypt, CSRF Protection, Session Management, Authentication Filters, PreparedStatement"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Server:</strong> Apache Tomcat 10.1.28 (Embedded)"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Build &amp; Packaging:</strong> Apache Maven 3.8+, Maven Shade Plugin, Fat JAR"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Deployment &amp; Infrastructure:</strong> Docker, Render, Aiven MySQL"
        }
      ],
      "meta": {
        "title": "FoodHub | Ashraf Khan",
        "description": "Explore FoodHub, a full-stack online food ordering and restaurant management platform built with Java, Jakarta Servlet/JSP, JDBC, and MySQL.",
        "keywords": "FoodHub, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/projects/foodhub",
        "ogTitle": "FoodHub | Ashraf Khan",
        "ogDescription": "Explore FoodHub, a full-stack online food ordering and restaurant management platform built with Java, Jakarta Servlet/JSP, JDBC, and MySQL.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/besterra-group.jpg?v=2",
        "ogImageAlt": "FoodHub",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/projects/foodhub#webpage\",\"url\":\"https://ashrafkhan.live/projects/foodhub\",\"name\":\"FoodHub\",\"description\":\"Explore FoodHub, a full-stack online food ordering and restaurant management platform built with Java, Jakarta Servlet/JSP, JDBC, and MySQL.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/projects/foodhub#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/projects/foodhub#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/projects/foodhub#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://ashrafkhan.live\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Projects\",\"item\":\"https://ashrafkhan.live/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"FoodHub\",\"item\":\"https://ashrafkhan.live/projects/foodhub\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/projects/foodhub#project\",\"name\":\"FoodHub\",\"description\":\"A modern, fully responsive food ordering and restaurant management platform, designed and built from scratch: a full-stack application featuring customer ordering, restaurant management, secure authentication, and admin dashboards, powered by Java 21, Spring Boot, React.js, and MySQL.\",\"url\":\"https://ashrafkhan.live/projects/foodhub\",\"image\":\"https://ashrafkhan.live/assets/og/projects/besterra-group.jpg?v=2\",\"inLanguage\":\"en\",\"keywords\":\"Java, HTML5, CSS3, JavaScript, MySQL, BCrypt\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"FoodHub\",\"url\":\"https://food-hub-ozgb.onrender.com/\"}}]}"
        ]
      }
    },
    {
      "slug": "medinex-ai-health-app",
      "title": "MediNex-AI-Health-App",
      "shortDescription": "AI-Powered Healthcare Platform — Your intelligent health companion for AI-powered...",
      "fullDescription": "AI-Powered Healthcare Platform — Your intelligent health companion for AI-powered symptom analysis, medical report insights, and personalized healthcare guidance.",
      "featured": true,
      "featuredLabel": "Featured",
      "hoverLabel": "View Project",
      "backLabel": "Back to Projects",
      "chip": {
        "sectionLabel": "Education",
        "href": "/career#education",
        "prefix": "Graduation project",
        "label": "University of India"
      },
      "techStackLabel": "Tech Stack",
      "techIcons": [
        {
          "name": "React 18",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "Vite",
          "colorClass": "text-purple-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Node.js (ESM)",
          "colorClass": "text-green-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z\"></path>"
          }
        },
        {
          "name": "Express",
          "colorClass": "text-neutral-800 dark:text-neutral-200",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z\"></path>"
          }
        },
        {
          "name": "Mongoose",
          "colorClass": "text-red-700 dark:text-red-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.014 7.37a9.162 9.162 0 0 0-.808.025c-.218.017-.434.072-.65.11.229.118.456.213.68.315.225.103.436.232.629.387-.253-.097-.499-.208-.752-.298a8.046 8.046 0 0 0-1.624-.421c-.273-.037-.546-.073-.819.005-.276.078-.354.18-.38.458-.04.46.098.887.281 1.298a4.432 4.432 0 0 0 1.185 1.573c.391.335.825.598 1.305.787.136.053.274.103.411.155l-.009.032c-.263-.072-.532-.126-.787-.22a4.14 4.14 0 0 1-1.222-.73 4.16 4.16 0 0 1-1.007-1.22 3.43 3.43 0 0 1-.43-1.609l-.012.005C4.891 7.488.402 11.595.035 11.94l-.034.014c-.002.005 0 .01.003.016L0 11.974l.005-.002c.004.008.01.016.013.024.087-.019.173-.042.26-.054l.069-.01c.324-.115.655-.205.997-.253.484-.069.985-.159 1.48-.156.468.002.943.074 1.402.153.129.022.255.052.38.087.335.075.65.21.933.391l.06.03c.403.19.758.47 1.038.811.052.057.141.116.187.178.096.114.142.236.303.363v-1.737h2.01l.939 1.733.942-1.733h2.07v3.357l.343-.226s.375-1 2.116-1.14l1.996-.064c-.308-.637-.307-.637-.159-.83.147-.19 1.28-.314 1.48-.433l2.912-.588c.007-.022.015.012.03.007.072-.022.147-.037.25-.061l.66-.16c.042-.025.093-.034.14-.05.308-.107.577-.245.726-.573.145-.319.339-.616.41-.967.022-.111.003-.208-.078-.288-.097-.096-.222-.138-.35-.171-.421-.173-.84-.35-1.264-.513-.261-.101-.529-.185-.795-.27a30.574 30.574 0 0 0-.794-.243c-.244-.072-.49-.138-.736-.205-.24-.066-.48-.133-.72-.192-.282-.07-.565-.13-.847-.195-.215-.05-.428-.102-.644-.146-.234-.047-.47-.089-.706-.13-.302-.053-.602-.112-.905-.153-.366-.05-.734-.082-1.101-.125-.345-.04-.691-.065-1.038-.07zm-3.303.767a.154.154 0 0 1 .056.007c.42.13.83.277 1.216.491.365.203.695.45.979.756.012.013.02.028.036.05l-.645-.293-.021.026.37.551-.022.022a1.986 1.986 0 0 0-.665-.322l-.02.02.633.74-.416-.136-.017.02c.163.27.376.505.58.775-.354-.2-.665-.42-.956-.669a4.488 4.488 0 0 1-1.01-1.185c-.107-.19-.201-.385-.222-.606a.468.468 0 0 1 .011-.15.123.123 0 0 1 .057-.064z\"></path>"
          }
        },
        {
          "name": "Docker",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/MediNex-AI-Health-App",
      "sourceLabel": "Source Code",
      "privateSourceLabel": null,
      "demoUrl": "https://medi-nex-ai-health-apps.vercel.app/",
      "demoLabel": "Live Demo",
      "cta": {
        "prompt": "Need something like this?",
        "linkLabel": "Tell me about your project",
        "href": "/contact?intent=project&project=medinex-ai-health-app"
      },
      "screenshots": [
        {
          "src": "/assets/projects/holme/holme-engineering-homepage-desktop.webp?v=2",
          "alt": "MediNex-AI-Health-App: screenshot 1 of 3"
        },
        {
          "src": "/assets/projects/holme/holme-engineering-mobile-pages.webp?v=2",
          "alt": "MediNex-AI-Health-App: screenshot 2 of 3"
        },
        {
          "src": "/assets/projects/holme/holme-engineering-cms-content-editor.webp?v=2",
          "alt": "MediNex-AI-Health-App: screenshot 3 of 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "Project Overview"
        },
        {
          "type": "paragraph",
          "html": "MediNex brings essential healthcare services together in one intelligent platform, helping users understand their symptoms, analyze medical reports, discover healthcare specialists, and access AI-powered health assistance."
        },
        {
          "type": "heading",
          "text": "Key Features"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Featured Specialists Carousel:</strong> Dynamic Swiper autoplay carousel displaying specialist profiles, ratings, hospital affiliations, and portraits through the doctors API.",
            "<strong class=\"text-foreground font-semibold\">AI Symptom Checker &amp; Emergency Triage:</strong> Confidence-scored condition insights, specialist recommendations, medical history context, and immediate red-flag emergency alerts.",
            "<strong class=\"text-foreground font-semibold\">Smart Hospital &amp; Specialist Finder:</strong> Discover nearby hospitals and healthcare specialists using search radius and specialty filters, with OpenStreetMap previews or Google Maps integration.",
            "<strong class=\"text-foreground font-semibold\">Medical Report Analyzer:</strong> Drag-and-drop PDF, JPG, PNG, and TXT uploads with OCR text extraction using Tesseract.js, biomarker breakdown tables, and clinical next-step insights.",
            "<strong class=\"text-foreground font-semibold\">24/7 AI Health Chat Assistant:</strong> Interactive healthcare conversations powered by Google Gemini and OpenAI, with intelligent fallback responses.",
            "<strong class=\"text-foreground font-semibold\">Executive Health Dashboard:</strong> Live KPI counters, recent health activity timeline, and interactive medical records analytics using Chart.js.",
            "<strong class=\"text-foreground font-semibold\">Authentication &amp; Patient Profile:</strong> Secure JWT authentication, personal and medical profile management, blood group and chronic condition details, notification preferences, and password updates."
          ]
        },
        {
          "type": "heading",
          "text": "My Role"
        },
        {
          "type": "list",
          "items": [
            "Designed and developed a full-stack healthcare platform using React, Vite, Tailwind CSS, Node.js, and Express.",
            "Implemented AI-powered symptom checking with confidence-based condition insights and emergency triage alerts.",
            "Integrated Google Gemini and OpenAI APIs to power intelligent healthcare conversations.",
            "Developed a medical report analyzer supporting multiple file formats with OCR-based text extraction and biomarker analysis.",
            "Built hospital and specialist discovery with location-based filtering and interactive map integration.",
            "Implemented secure authentication using JWT and bcryptjs, including patient profile and medical history management.",
            "Developed interactive healthcare dashboards with live KPIs, activity timelines, and Chart.js visualizations.",
            "Implemented file upload handling, API rate limiting, and backend request validation.",
            "Added MongoDB integration with an automatic local JSON database fallback for zero-configuration development.",
            "Prepared the application for deployment using Docker, Nginx, Render, Vercel, and Netlify."
          ]
        },
        {
          "type": "heading",
          "text": "Challenges & Solutions"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Challenge:</strong> Healthcare information is often scattered across different platforms. Users need separate services for symptom assessment, medical report interpretation, specialist discovery, and healthcare guidance, making it difficult to access everything in one place."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Solution:</strong> Developed MediNex as an integrated AI-powered healthcare platform combining symptom triage, medical report analysis, AI health conversations, hospital discovery, and patient health management. Integrated Gemini and OpenAI for AI assistance, Tesseract.js for OCR processing, and mapping services for local healthcare discovery."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Result:</strong> Created a unified healthcare experience where users can explore symptoms, understand medical report insights, discover nearby specialists, and manage their health information through a single interactive platform."
        },
        {
          "type": "heading",
          "text": "Tech Stack"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> React 18, Vite, Tailwind CSS, Heroicons, Swiper, Chart.js, React Hot Toast, Axios"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Backend:</strong> Node.js (ESM), Express.js, Mongoose, Multer, Tesseract.js, JWT, bcryptjs, express-rate-limit"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Database:</strong> MongoDB, Local JSON Database Fallback"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">AI &amp; Maps:</strong> Google Gemini API, OpenAI REST API, Google Maps Places API, Google Maps JavaScript API, OpenStreetMap Nominatim"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Testing:</strong> Jest, Supertest, ESLint"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Deployment &amp; Infrastructure:</strong> Docker, Docker Compose, Nginx, Render Blueprint, Vercel, Netlify"
        }
      ],
      "meta": {
        "title": "MediNex-AI-Health-App | Ashraf Khan",
        "description": "Explore MediNex-AI-Health-App, an AI-powered healthcare platform for symptom analysis, medical report OCR insights, and specialist discovery built with React, Node.js, Gemini, and MongoDB.",
        "keywords": "MediNex-AI-Health-App, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/projects/medinex-ai-health-app",
        "ogTitle": "MediNex-AI-Health-App | Ashraf Khan",
        "ogDescription": "Explore MediNex-AI-Health-App, an AI-powered healthcare platform for symptom analysis, medical report OCR insights, and specialist discovery built with React, Node.js, Gemini, and MongoDB.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/holme-engineering.jpg?v=2",
        "ogImageAlt": "MediNex-AI-Health-App",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/projects/medinex-ai-health-app#webpage\",\"url\":\"https://ashrafkhan.live/projects/medinex-ai-health-app\",\"name\":\"MediNex-AI-Health-App\",\"description\":\"Explore MediNex-AI-Health-App, an AI-powered healthcare platform for symptom analysis, medical report OCR insights, and specialist discovery built with React, Node.js, Gemini, and MongoDB.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/projects/medinex-ai-health-app#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/projects/medinex-ai-health-app#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/projects/medinex-ai-health-app#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://ashrafkhan.live\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Projects\",\"item\":\"https://ashrafkhan.live/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"MediNex-AI-Health-App\",\"item\":\"https://ashrafkhan.live/projects/medinex-ai-health-app\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/projects/medinex-ai-health-app#project\",\"name\":\"MediNex-AI-Health-App\",\"description\":\"AI-Powered Healthcare Platform — Your intelligent health companion for AI-powered symptom analysis, medical report insights, and personalized healthcare guidance.\",\"url\":\"https://ashrafkhan.live/projects/medinex-ai-health-app\",\"image\":\"https://ashrafkhan.live/assets/og/projects/holme-engineering.jpg?v=2\",\"inLanguage\":\"en\",\"keywords\":\"React 18, Vite, Tailwind CSS, Node.js (ESM), Express, Mongoose, Docker\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"MediNex-AI-Health-App\",\"url\":\"https://medi-nex-ai-health-apps.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "pdf-banao",
      "title": "PDF Banao",
      "shortDescription": "PDF Toolkit built with React, TypeScript, and Vite: a fast, clean, and modern PDF utility...",
      "fullDescription": "PDF Toolkit built with React, TypeScript, and Vite: a fast, clean, and modern PDF utility platform offering essential document management, editing, conversion, and productivity tools.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "View Project",
      "backLabel": "Back to Projects",
      "chip": {
        "sectionLabel": "Career",
        "href": "/career",
        "prefix": "Built for",
        "label": "Tap Academy"
      },
      "techStackLabel": "Tech Stack",
      "techIcons": [
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "TypeScript",
          "colorClass": "text-blue-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z\"></path>"
          }
        },
        {
          "name": "Vite",
          "colorClass": "text-purple-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Vercel",
          "colorClass": "text-neutral-800 dark:text-neutral-200",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"m12 1.608 12 20.784H0Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/PDF-Banao",
      "sourceLabel": "Source Code",
      "privateSourceLabel": null,
      "demoUrl": "https://pdf-banao-beta.vercel.app/",
      "demoLabel": "Live Demo",
      "cta": {
        "prompt": "Need something like this?",
        "linkLabel": "Tell me about your project",
        "href": "/contact?intent=project&project=pdf-banao"
      },
      "screenshots": [
        {
          "src": "/assets/projects/trainer-os/1.webp?v=2",
          "alt": "PDF Banao: screenshot 1 of 3"
        },
        {
          "src": "/assets/projects/trainer-os/2.webp?v=2",
          "alt": "PDF Banao: screenshot 2 of 3"
        },
        {
          "src": "/assets/projects/trainer-os/3.webp?v=2",
          "alt": "PDF Banao: screenshot 3 of 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "Project Overview"
        },
        {
          "type": "paragraph",
          "html": "PDF Banao is an all-in-one PDF and document toolkit designed to make everyday document management simple, fast, and accessible. It brings essential PDF editing, conversion, compression, and utility tools together in one clean, responsive workspace."
        },
        {
          "type": "paragraph",
          "html": "The platform allows users to edit PDFs, merge and split documents, convert images and DOCX files into PDFs, remove image backgrounds, generate and scan QR codes, and create professional resumes — all from a single web application."
        },
        {
          "type": "paragraph",
          "html": "I designed and developed PDF Banao with a focus on simplicity, performance, and a smooth user experience, using React, TypeScript, and Vite. The application is deployed on Vercel for easy access."
        },
        {
          "type": "heading",
          "text": "Key Features"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">PDF Editor:</strong> Edit PDFs with text, drawing, links, and image tools.",
            "<strong class=\"text-foreground font-semibold\">PDF Compressor:</strong> Reduce PDF file sizes for easier storage and sharing.",
            "<strong class=\"text-foreground font-semibold\">Image to PDF:</strong> Convert images into PDF documents.",
            "<strong class=\"text-foreground font-semibold\">Merge PDF:</strong> Combine multiple PDF files into one document.",
            "<strong class=\"text-foreground font-semibold\">Split PDF:</strong> Extract selected pages or divide PDFs into separate files.",
            "<strong class=\"text-foreground font-semibold\">Background Remove:</strong> Remove backgrounds from images.",
            "<strong class=\"text-foreground font-semibold\">QR Tools:</strong> Generate and scan QR codes.",
            "<strong class=\"text-foreground font-semibold\">Resume Builder:</strong> Create professional resumes with an easy-to-use interface.",
            "<strong class=\"text-foreground font-semibold\">DOCX to PDF:</strong> Convert Word documents into PDF format."
          ]
        },
        {
          "type": "heading",
          "text": "My Contributions"
        },
        {
          "type": "list",
          "items": [
            "Designed and developed the complete PDF Banao web application.",
            "Built a responsive user interface using React and Tailwind CSS.",
            "Implemented PDF editing, compression, merging, and splitting features.",
            "Developed image-to-PDF and DOCX-to-PDF conversion functionality.",
            "Integrated background removal and QR code utilities.",
            "Built a resume creation experience.",
            "Configured the production build and Vercel deployment."
          ]
        },
        {
          "type": "heading",
          "text": "Technical Highlights"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Modern Frontend:</strong> React with TypeScript for a maintainable and scalable application.",
            "<strong class=\"text-foreground font-semibold\">Fast Development:</strong> Vite for optimized development and production builds.",
            "<strong class=\"text-foreground font-semibold\">Responsive UI:</strong> Tailwind CSS for clean layouts across desktop, tablet, and mobile devices.",
            "<strong class=\"text-foreground font-semibold\">Icon System:</strong> Lucide React for consistent and lightweight icons.",
            "<strong class=\"text-foreground font-semibold\">Production Deployment:</strong> Vercel hosting with optimized build output."
          ]
        },
        {
          "type": "heading",
          "text": "Tech Stack"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> React, TypeScript, Vite, Tailwind CSS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Icons/UI:</strong> lucide-react"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Build Tool:</strong> Vite"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Package Manager:</strong> npm"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Deployment:</strong> Vercel"
        }
      ],
      "meta": {
        "title": "PDF Banao | Ashraf Khan",
        "description": "Explore PDF Banao, a PDF Toolkit built with React, TypeScript, and Vite: a fast, clean, and modern PDF utility platform offering essential document management, editing, conversion, and productivity tools.",
        "keywords": "PDF Banao, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/projects/pdf-banao",
        "ogTitle": "PDF Banao | Ashraf Khan",
        "ogDescription": "Explore PDF Banao, a PDF Toolkit built with React, TypeScript, and Vite: a fast, clean, and modern PDF utility platform offering essential document management, editing, conversion, and productivity tools.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/trainer-os.jpg?v=2",
        "ogImageAlt": "PDF Banao",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/projects/pdf-banao#webpage\",\"url\":\"https://ashrafkhan.live/projects/pdf-banao\",\"name\":\"PDF Banao\",\"description\":\"Explore PDF Banao, a PDF Toolkit built with React, TypeScript, and Vite: a fast, clean, and modern PDF utility platform offering essential document management, editing, conversion, and productivity tools.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/projects/pdf-banao#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/projects/pdf-banao#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/projects/pdf-banao#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://ashrafkhan.live\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Projects\",\"item\":\"https://ashrafkhan.live/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"PDF Banao\",\"item\":\"https://ashrafkhan.live/projects/pdf-banao\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/projects/pdf-banao#project\",\"name\":\"PDF Banao\",\"description\":\"PDF Toolkit built with React, TypeScript, and Vite: a fast, clean, and modern PDF utility platform offering essential document management, editing, conversion, and productivity tools.\",\"url\":\"https://ashrafkhan.live/projects/pdf-banao\",\"image\":\"https://ashrafkhan.live/assets/og/projects/trainer-os.jpg?v=2\",\"inLanguage\":\"en\",\"keywords\":\"React, TypeScript, Vite, Tailwind CSS, Vercel\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"PDF Banao\",\"url\":\"https://pdf-banao-beta.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "click2play-game",
      "title": "Click2Play-Game",
      "shortDescription": "A static, no-install game discovery hub with a clean origami-inspired identity, featuring...",
      "fullDescription": "A static, no-install game discovery hub with a clean origami-inspired identity, featuring electric blue interactive elements, red artwork accents, and lime-green play indicators. Built using HTML, CSS, and vanilla JavaScript, it offers an instant, browser-based gaming experience with no downloads, installations, build tools, frameworks, backend runtime, or external production dependencies.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "View Project",
      "backLabel": "Back to Projects",
      "chip": {
        "sectionLabel": "Career",
        "href": "/career",
        "prefix": "Built during",
        "label": "Backend Developer Intern"
      },
      "techStackLabel": "Tech Stack",
      "techIcons": [
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "TypeScript",
          "colorClass": "text-blue-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z\"></path>"
          }
        },
        {
          "name": "Vite",
          "colorClass": "text-purple-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Vercel",
          "colorClass": "text-neutral-800 dark:text-neutral-200",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"m12 1.608 12 20.784H0Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/Click2Play-Game",
      "sourceLabel": "Source Code",
      "privateSourceLabel": null,
      "demoUrl": "https://click2play-game.vercel.app/",
      "demoLabel": "Live Demo",
      "cta": {
        "prompt": "Need something like this?",
        "linkLabel": "Tell me about your project",
        "href": "/contact?intent=project&project=click2play-game"
      },
      "screenshots": [
        {
          "src": "/assets/projects/cureway/1.webp?v=2",
          "alt": "Click2Play-Game: screenshot 1 of 3"
        },
        {
          "src": "/assets/projects/cureway/2.webp?v=2",
          "alt": "Click2Play-Game: screenshot 2 of 3"
        },
        {
          "src": "/assets/projects/cureway/3.webp?v=2",
          "alt": "Click2Play-Game: screenshot 3 of 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "Project Overview"
        },
        {
          "type": "paragraph",
          "html": "Click2Play HUB is a static game discovery platform designed to help users explore, discover, and launch browser games without downloads or installations. It features a curated library of 173 games, organized across genres, platforms, and availability categories, with direct external game launching."
        },
        {
          "type": "paragraph",
          "html": "Built with HTML, CSS, and vanilla JavaScript, the platform uses a restrained origami-inspired visual identity with electric blue actions, red artwork accents, and lime play indicators. It runs entirely in the browser without a build step, frontend framework, server-side runtime, or production dependencies."
        },
        {
          "type": "heading",
          "text": "Key Features"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Game Discovery:</strong> Explore 173 curated game records, including all 36 original games and additional web ports, emulations, and fan projects.",
            "<strong class=\"text-foreground font-semibold\">Direct Game Launching:</strong> Play Now opens verified external game URLs directly in a new browser tab while keeping Click2Play open.",
            "<strong class=\"text-foreground font-semibold\">Link Pending Handling:</strong> Games without verified launch URLs or requiring original files display a disabled Link Pending state instead of broken links.",
            "<strong class=\"text-foreground font-semibold\">Multiple Views:</strong> Home, Discover, Trending, Genres, and About with separate hash-routed views.",
            "<strong class=\"text-foreground font-semibold\">Advanced Discovery:</strong> Search games using combined genre, platform, availability, and feature filters.",
            "<strong class=\"text-foreground font-semibold\">Sorting Options:</strong> Five sorting modes, removable filter chips, and dynamic result counts.",
            "<strong class=\"text-foreground font-semibold\">Flexible Layouts:</strong> Switch between grid and list views.",
            "<strong class=\"text-foreground font-semibold\">Global Search:</strong> Keyboard shortcuts, Escape handling, clear functionality, keyboard focus management, and empty states.",
            "<strong class=\"text-foreground font-semibold\">Trending Rankings:</strong> Editorial game rankings without fabricated player counts or growth statistics.",
            "<strong class=\"text-foreground font-semibold\">Genre Exploration:</strong> Eight primary genre tiles, expandable additional categories, real game counts, and prefiltered Discover links.",
            "<strong class=\"text-foreground font-semibold\">Responsive Experience:</strong> Mobile navigation, collapsible filters, visible focus states, semantic controls, and reduced-motion support.",
            "<strong class=\"text-foreground font-semibold\">Visual Identity:</strong> Origami controller illustration, folded navigation accents, artwork-led game cards, and responsive layouts."
          ]
        },
        {
          "type": "heading",
          "text": "Technical Highlights"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Static Architecture:</strong> Built using HTML, CSS, and vanilla JavaScript without a framework or build process.",
            "<strong class=\"text-foreground font-semibold\">Hash-Based Routing:</strong> Separate Home, Discover, Trending, Genres, and About views managed through URL hash navigation.",
            "<strong class=\"text-foreground font-semibold\">Game Data Management:</strong> A curated collection of 173 game records with structured genre, platform, availability, and feature information.",
            "<strong class=\"text-foreground font-semibold\">Direct External Navigation:</strong> Secure game launching using target=\"_blank\" and rel=\"noopener noreferrer\".",
            "<strong class=\"text-foreground font-semibold\">Advanced Filtering:</strong> Combined filters, removable chips, dynamic counts, and five sorting options.",
            "<strong class=\"text-foreground font-semibold\">Search Experience:</strong> Global and Discover search with keyboard interactions and accessible empty states.",
            "<strong class=\"text-foreground font-semibold\">Responsive Design:</strong> Adaptive layouts and mobile-friendly navigation across screen sizes.",
            "<strong class=\"text-foreground font-semibold\">Accessibility:</strong> Semantic controls, visible keyboard focus, and reduced-motion support."
          ]
        },
        {
          "type": "heading",
          "text": "Technical Implementation"
        },
        {
          "type": "list",
          "items": [
            "Developed a static game discovery experience using HTML, CSS, and vanilla JavaScript.",
            "Organized the application into five hash-routed views: Home, Discover, Trending, Genres, and About.",
            "Integrated 173 curated game records while preserving all 36 original games.",
            "Implemented direct external game launching without iframes or intermediate player screens.",
            "Added graceful handling for unavailable game links through disabled Link Pending states.",
            "Developed advanced search, filtering, sorting, and grid/list display functionality.",
            "Created responsive navigation, collapsible filters, and keyboard-accessible interactions.",
            "Designed an origami-inspired interface with consistent colors, typography, artwork, and interactive indicators."
          ]
        },
        {
          "type": "heading",
          "text": "Challenges & Solutions"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Challenge:</strong> Providing a seamless game-launching experience without hosting or embedding games."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Solution:</strong> Implemented direct external navigation that opens verified game URLs in a separate browser tab while keeping Click2Play open."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Result:</strong> Users can launch supported games directly without downloads, installations, iframes, or intermediate player screens."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Challenge:</strong> Handling games without verified launch URLs or games requiring original files."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Solution:</strong> Introduced a Link Pending state that disables unavailable launch actions instead of exposing broken links."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Result:</strong> A cleaner discovery experience with clear availability information."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Challenge:</strong> Helping users navigate a large collection of games efficiently."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Solution:</strong> Combined global search, genre and platform filters, availability options, five sorting modes, and grid/list views."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Result:</strong> Users can discover relevant games through a flexible and organized browsing experience."
        },
        {
          "type": "heading",
          "text": "Tech Stack"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> HTML5, CSS3, Vanilla JavaScript"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Architecture:</strong> Static Website, Hash-Based Routing"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Design &amp; UI:</strong> Origami-Inspired Design System, Responsive Layouts, Custom CSS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Navigation &amp; Interaction:</strong> JavaScript, URL Hash Navigation, Keyboard Shortcuts"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Security:</strong> noopener noreferrer, Secure External Link Handling"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Runtime:</strong> Browser-Based, No Build Step, No Server-Side Runtime, No Production Dependencies"
        }
      ],
      "meta": {
        "title": "Click2Play-Game | Ashraf Khan",
        "description": "Explore Click2Play-Game, a static, no-install browser-based game discovery hub built with HTML, CSS, and vanilla JavaScript.",
        "keywords": "Click2Play-Game, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/projects/click2play-game",
        "ogTitle": "Click2Play-Game | Ashraf Khan",
        "ogDescription": "Explore Click2Play-Game, a static, no-install browser-based game discovery hub built with HTML, CSS, and vanilla JavaScript.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/cureway.jpg?v=2",
        "ogImageAlt": "Click2Play-Game",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/projects/click2play-game#webpage\",\"url\":\"https://ashrafkhan.live/projects/click2play-game\",\"name\":\"Click2Play-Game\",\"description\":\"Explore Click2Play-Game, a static, no-install browser-based game discovery hub built with HTML, CSS, and vanilla JavaScript.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/projects/click2play-game#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/projects/click2play-game#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/projects/click2play-game#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://ashrafkhan.live\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Projects\",\"item\":\"https://ashrafkhan.live/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Click2Play-Game\",\"item\":\"https://ashrafkhan.live/projects/click2play-game\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/projects/click2play-game#project\",\"name\":\"Click2Play-Game\",\"description\":\"A static, no-install game discovery hub with a clean origami-inspired identity, featuring electric blue interactive elements, red artwork accents, and lime-green play indicators. Built using HTML, CSS, and vanilla JavaScript, it offers an instant, browser-based gaming experience with no downloads, installations, build tools, frameworks, backend runtime, or external production dependencies.\",\"url\":\"https://ashrafkhan.live/projects/click2play-game\",\"image\":\"https://ashrafkhan.live/assets/og/projects/cureway.jpg?v=2\",\"inLanguage\":\"en\",\"keywords\":\"React, TypeScript, Vite, Tailwind CSS, Vercel\",\"contributor\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"Click2Play-Game\",\"url\":\"https://click2play-game.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "pureharvest-farms",
      "title": "PureHarvest Farms",
      "shortDescription": "A modern, fully responsive organic food website built with React, designed to showcase...",
      "fullDescription": "A modern, fully responsive organic food website built with React, designed to showcase fresh, natural, and farm-grown products. It features an interactive product catalog, category-based filtering, a detailed About Us section, an attractive image gallery, informative organic farming blogs, customer testimonials, and a user-friendly contact form, delivering a smooth and engaging browsing experience across all devices.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "View Project",
      "backLabel": "Back to Projects",
      "chip": {
        "sectionLabel": "Career",
        "href": "/career",
        "prefix": "Built during",
        "label": "Tap Academy"
      },
      "techStackLabel": "Tech Stack",
      "techIcons": [
        {
          "name": "HTML5",
          "colorClass": "text-orange-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"></path>"
          }
        },
        {
          "name": "CSS3",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63\"></path>"
          }
        },
        {
          "name": "JavaScript",
          "colorClass": "text-yellow-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Swiper",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.692c4.586 0 8.308 3.722 8.308 8.308 0 4.586-3.722 8.308-8.308 8.308-4.586 0-8.308-3.722-8.308-8.308 0-4.586 3.722-8.308 8.308-8.308z\"></path>"
          }
        },
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/Pure-Harvest-Farms",
      "sourceLabel": "Source Code",
      "privateSourceLabel": null,
      "demoUrl": "https://pure-harvest-farms.vercel.app/",
      "demoLabel": "Live Demo",
      "cta": {
        "prompt": "Need something like this?",
        "linkLabel": "Tell me about your project",
        "href": "/contact?intent=project&project=pureharvest-farms"
      },
      "screenshots": [
        {
          "src": "/assets/projects/devaura/1.webp?v=2",
          "alt": "PureHarvest Farms: screenshot 1 of 3"
        },
        {
          "src": "/assets/projects/devaura/2.webp?v=2",
          "alt": "PureHarvest Farms: screenshot 2 of 3"
        },
        {
          "src": "/assets/projects/devaura/3.webp?v=2",
          "alt": "PureHarvest Farms: screenshot 3 of 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "Project Overview"
        },
        {
          "type": "paragraph",
          "html": "PureHarvest Farms is a responsive React website for an organic food brand, designed to showcase fresh organic products and promote sustainable farming. The platform provides an engaging browsing experience with product listings, category filtering, an About Us page, an image gallery, organic farming blogs, customer testimonials, and a contact form."
        },
        {
          "type": "paragraph",
          "html": "The website focuses on a clean, user-friendly interface, responsive layouts, and interactive sections to create a smooth experience across desktop, tablet, and mobile devices."
        },
        {
          "type": "heading",
          "text": "Key Features"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Product Browsing:</strong> Explore a collection of organic food products.",
            "<strong class=\"text-foreground font-semibold\">Category Filtering:</strong> Browse products by category.",
            "<strong class=\"text-foreground font-semibold\">About Us:</strong> Learn about the brand and its organic farming approach.",
            "<strong class=\"text-foreground font-semibold\">Image Gallery:</strong> Showcase organic products and farming activities.",
            "<strong class=\"text-foreground font-semibold\">Organic Farming Blogs:</strong> Read articles about organic agriculture and healthy living.",
            "<strong class=\"text-foreground font-semibold\">Customer Testimonials:</strong> Display customer feedback and experiences.",
            "<strong class=\"text-foreground font-semibold\">Contact Form:</strong> Allow visitors to send inquiries.",
            "<strong class=\"text-foreground font-semibold\">Responsive UI:</strong> Optimized layouts for desktop, tablet, and mobile devices.",
            "<strong class=\"text-foreground font-semibold\">Interactive Sections:</strong> Smooth sliders, animations, and engaging visual elements."
          ]
        },
        {
          "type": "heading",
          "text": "Tech Stack"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> React 18, React Router 6"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Styling:</strong> Sass, Tailwind CSS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">UI &amp; Animations:</strong> Swiper, React Slick, AOS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Build Tools:</strong> Create React App, npm"
        },
        {
          "type": "heading",
          "text": "Requirements"
        },
        {
          "type": "list",
          "items": [
            "Node.js 18 or newer",
            "npm 9 or newer"
          ]
        }
      ],
      "meta": {
        "title": "PureHarvest Farms | Ashraf Khan",
        "description": "Discover PureHarvest Farms, a modern, fully responsive organic food website built with React showcasing fresh, natural, and farm-grown products.",
        "keywords": "PureHarvest Farms, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/projects/pureharvest-farms",
        "ogTitle": "PureHarvest Farms | Ashraf Khan",
        "ogDescription": "Discover PureHarvest Farms, a modern, fully responsive organic food website built with React showcasing fresh, natural, and farm-grown products.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/devaura.jpg?v=2",
        "ogImageAlt": "PureHarvest Farms",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/projects/pureharvest-farms#webpage\",\"url\":\"https://ashrafkhan.live/projects/pureharvest-farms\",\"name\":\"PureHarvest Farms\",\"description\":\"Discover PureHarvest Farms, a modern, fully responsive organic food website built with React showcasing fresh, natural, and farm-grown products.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/projects/pureharvest-farms#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/projects/pureharvest-farms#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/projects/pureharvest-farms#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://ashrafkhan.live\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Projects\",\"item\":\"https://ashrafkhan.live/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"PureHarvest Farms\",\"item\":\"https://ashrafkhan.live/projects/pureharvest-farms\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/projects/pureharvest-farms#project\",\"name\":\"PureHarvest Farms\",\"description\":\"A modern, fully responsive organic food website built with React, designed to showcase fresh, natural, and farm-grown products. It features an interactive product catalog, category-based filtering, a detailed About Us section, an attractive image gallery, informative organic farming blogs, customer testimonials, and a user-friendly contact form, delivering a smooth and engaging browsing experience across all devices.\",\"url\":\"https://ashrafkhan.live/projects/pureharvest-farms\",\"image\":\"https://ashrafkhan.live/assets/og/projects/devaura.jpg?v=2\",\"inLanguage\":\"en\",\"keywords\":\"HTML5, CSS3, JavaScript, Tailwind CSS, Swiper, React\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"PureHarvest Farms\",\"url\":\"https://pure-harvest-farms.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "my-portfolio",
      "title": "My Portfolio",
      "shortDescription": "My English/Arabic portfolio, with a full RTL layout, prerendered pages, a Postmark...",
      "fullDescription": "My English/Arabic portfolio, with a full RTL layout, prerendered pages, a Postmark contact form behind Turnstile, a testimonials page, and pages for AI agents.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "View Project",
      "backLabel": "Back to Projects",
      "chip": {
        "sectionLabel": "Career",
        "href": "/career",
        "prefix": "Built for",
        "label": "Tap Academy"
      },
      "techStackLabel": "Tech Stack",
      "techIcons": [
        {
          "name": "Next.js",
          "colorClass": "text-neutral-800 dark:text-neutral-200",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z\"></path>"
          }
        },
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "TypeScript",
          "colorClass": "text-blue-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Framer Motion",
          "colorClass": "text-fuchsia-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "none",
            "stroke": "currentColor",
            "strokeWidth": "2",
            "strokeLinecap": "round",
            "strokeLinejoin": "round",
            "innerHtml": "<path d=\"M12 12l-8 -8v16l16 -16v16l-4 -4\"></path><path d=\"M20 12l-8 8l-4 -4\"></path>"
          }
        },
        {
          "name": "next-intl",
          "colorClass": "text-neutral-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "none",
            "stroke": "currentColor",
            "strokeWidth": "2",
            "strokeLinecap": "round",
            "strokeLinejoin": "round",
            "innerHtml": "<path d=\"M9 6.371c0 4.418 -2.239 6.629 -5 6.629\"></path><path d=\"M4 6.371h7\"></path><path d=\"M5 9c0 2.144 2.252 3.908 6 4\"></path><path d=\"M12 20l4 -9l4 9\"></path><path d=\"M19.1 18h-6.2\"></path><path d=\"M6.694 3l.793 .582\"></path>"
          }
        },
        {
          "name": "Lenis",
          "colorClass": "text-neutral-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "none",
            "stroke": "currentColor",
            "strokeWidth": "2",
            "strokeLinecap": "round",
            "strokeLinejoin": "round",
            "innerHtml": "<path d=\"M12 4l-8 4l8 4l8 -4l-8 -4\"></path><path d=\"M4 12l8 4l8 -4\"></path><path d=\"M4 16l8 4l8 -4\"></path>"
          }
        },
        {
          "name": "Sentry",
          "colorClass": "text-purple-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.91 2.505c-.873-1.448-2.972-1.448-3.844 0L6.904 7.92a15.478 15.478 0 0 1 8.53 12.811h-2.221A13.301 13.301 0 0 0 5.784 9.814l-2.926 5.06a7.65 7.65 0 0 1 4.435 5.848H2.194a.365.365 0 0 1-.298-.534l1.413-2.402a5.16 5.16 0 0 0-1.614-.913L.296 19.275a2.182 2.182 0 0 0 .812 2.999 2.24 2.24 0 0 0 1.086.288h6.983a9.322 9.322 0 0 0-3.845-8.318l1.11-1.922a11.47 11.47 0 0 1 4.95 10.24h5.915a17.242 17.242 0 0 0-7.885-15.28l2.244-3.845a.37.37 0 0 1 .504-.13c.255.14 9.75 16.708 9.928 16.9a.365.365 0 0 1-.327.543h-2.287c.029.612.029 1.223 0 1.831h2.297a2.206 2.206 0 0 0 1.922-3.31z\"></path>"
          }
        }
      ],
      "sourceUrl": null,
      "sourceLabel": null,
      "privateSourceLabel": "Private",
      "demoUrl": "https://ashrafkhan.live",
      "demoLabel": "Live Demo",
      "cta": {
        "prompt": "Need something like this?",
        "linkLabel": "Tell me about your project",
        "href": "/contact?intent=project&project=my-portfolio"
      },
      "screenshots": [
        {
          "src": "/assets/projects/portfolio/1.webp?v=2",
          "alt": "My Portfolio: screenshot 1 of 2"
        },
        {
          "src": "/assets/projects/portfolio/2.webp?v=2",
          "alt": "My Portfolio: screenshot 2 of 2"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "Project Overview"
        },
        {
          "type": "paragraph",
          "html": "This site is my personal portfolio: a bilingual, multi-page application showcasing my projects, career, certifications, and recommendations to recruiters, clients, and international employers."
        },
        {
          "type": "paragraph",
          "html": "Developer portfolios often trade speed for visual complexity, or strip away personality in pursuit of speed. This site aims for both, with layered animation that never waits on JavaScript to show content, complete English/Arabic internationalization, and dark and light themes built on shared color tokens, in a single codebase."
        },
        {
          "type": "paragraph",
          "html": "My work on it covers the Arabic version with a full right-to-left layout, a contact form that delivers through Postmark behind Cloudflare Turnstile, the testimonials page, a layer for AI agents (llms.txt, a Markdown version of every page, and WebMCP tools), and a loading model where every page is prerendered and no content waits behind a skeleton."
        },
        {
          "type": "heading",
          "text": "Key Features"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Bilingual experience</strong>: English at the root and Arabic under /ar, with a full RTL layout and native Arabic typography",
            "<strong class=\"text-foreground font-semibold\">Dark/light mode</strong>: theme switching with a view transition and shared color tokens",
            "<strong class=\"text-foreground font-semibold\">Project case studies</strong>: MDX case studies with galleries, live demos, and links to the career entries and certificates they relate to",
            "<strong class=\"text-foreground font-semibold\">Career and achievements</strong>: a timeline of roles and education, and certifications with detail views",
            "<strong class=\"text-foreground font-semibold\">Testimonials</strong>: recommendations from clients, mentors, and teachers, on their own page and in a home-page card that opens each one in a dialog",
            "<strong class=\"text-foreground font-semibold\">Contact form</strong>: validated messages delivered through Postmark, with spam protection, a Request CV button that pre-fills the message, and a project inquiry from every case study",
            "<strong class=\"text-foreground font-semibold\">Machine-readable</strong>: an llms.txt index, a Markdown version of every page, and browser tools for AI agents (WebMCP)"
          ]
        },
        {
          "type": "heading",
          "text": "Technical Highlights"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Next.js 16 App Router</strong>: every page is prerendered at build time, with server components wherever a component does not need the browser",
            "<strong class=\"text-foreground font-semibold\">No loading screens</strong>: every page arrives prerendered with no skeletons, and a thin progress bar appears only when a navigation takes longer than 150 ms",
            "<strong class=\"text-foreground font-semibold\">Internationalization</strong>: next-intl with locale routing, translated metadata, plural-aware messages, and automatic RTL",
            "<strong class=\"text-foreground font-semibold\">Readable without JavaScript</strong>: page entrances only move content, and no text waits on JavaScript to appear",
            "<strong class=\"text-foreground font-semibold\">Lean client JavaScript</strong>: animation features load in their own chunk, off the critical path, and the custom cursor and smooth scrolling only load on devices that use them",
            "<strong class=\"text-foreground font-semibold\">One source of truth</strong>: the Markdown pages, llms.txt, structured data, and the years of experience are all generated from the same data the pages render",
            "<strong class=\"text-foreground font-semibold\">SEO</strong>: per-page metadata with hreflang links, structured data, breadcrumbs, and a 1200x630 share image for every project",
            "<strong class=\"text-foreground font-semibold\">Accessibility</strong>: a skip link, testimonial and certificate dialogs that keep focus inside, close on Esc, and return focus to what opened them, and reduced-motion support for page entrances, smooth scrolling, the cursor, and the contact form",
            "<strong class=\"text-foreground font-semibold\">Security and monitoring</strong>: security headers, a Content Security Policy in report-only mode, Cloudflare Turnstile on the contact form, and Sentry error tracking",
            "<strong class=\"text-foreground font-semibold\">Quality checks</strong>: strict TypeScript, ESLint, and Prettier, with a pre-commit hook on staged files"
          ]
        },
        {
          "type": "heading",
          "text": "My Contributions"
        },
        {
          "type": "list",
          "items": [
            "Added the Arabic version: /ar with a right-to-left layout, Arabic typography, case studies in both languages, and hreflang links",
            "Built the contact pipeline: validation shared by the form and the server, delivery through Postmark, Cloudflare Turnstile, a honeypot, and a rate limit, plus the Request CV and project inquiry flows",
            "Built the testimonials page, which lists every recommendation grouped by clients, mentors, and teachers, and the home-page card that opens each one in a dialog. On the Arabic site, each recommendation can switch between the Arabic translation and the English original",
            "Built the layer for AI agents: llms.txt, a Markdown version of every page (at /api/md and through Accept: text/markdown), and WebMCP tools in the browser",
            "Removed the route skeletons so every prerendered page renders its content directly, and replaced the top loader with a single progress bar that appears only on slow navigations",
            "Worked on performance, SEO, and accessibility: leaner client JavaScript, structured data and share images, keyboard-accessible dialogs, and a skip link",
            "Designed the light and dark color tokens in CSS variables, the view-transition theme switch, and a custom cursor that names icon-only controls, logos, and image links"
          ]
        },
        {
          "type": "heading",
          "text": "Challenges & Solutions"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Challenge:</strong> Combining rich animation, full bilingual support, and dark and light themes without making visitors wait for JavaScript."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Solution:</strong> Every page is prerendered with server components, so the HTML arrives complete, with no skeletons or loading screens. Motion is layered on top of content that is already there, and the heavier client code loads in separate chunks off the critical path, or only on the devices that use it."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Result:</strong> A visually rich, fully bilingual site whose pages are readable before any JavaScript runs."
        },
        {
          "type": "heading",
          "text": "Tech Stack"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lenis"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Content:</strong> MDX, React Markdown, gray-matter, next-intl"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">State:</strong> Zustand"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Services:</strong> Postmark, Cloudflare Turnstile, Sentry, Vercel Analytics"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Infrastructure:</strong> Vercel"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Tools:</strong> Turbopack, ESLint, Prettier, Husky, lint-staged, pnpm"
        }
      ],
      "meta": {
        "title": "My Portfolio | Ashraf Khan",
        "description": "My English/Arabic portfolio: an RTL layout, prerendered pages, a Postmark contact form with Turnstile, testimonials, and llms.txt and WebMCP for AI agents.",
        "keywords": "My Portfolio, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/projects/my-portfolio",
        "ogTitle": "My Portfolio | Ashraf Khan",
        "ogDescription": "My English/Arabic portfolio: an RTL layout, prerendered pages, a Postmark contact form with Turnstile, testimonials, and llms.txt and WebMCP for AI agents.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/my-portfolio.jpg",
        "ogImageAlt": "My Portfolio",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/projects/my-portfolio#webpage\",\"url\":\"https://ashrafkhan.live/projects/my-portfolio\",\"name\":\"My Portfolio\",\"description\":\"My English/Arabic portfolio: an RTL layout, prerendered pages, a Postmark contact form with Turnstile, testimonials, and llms.txt and WebMCP for AI agents.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/projects/my-portfolio#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/projects/my-portfolio#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/projects/my-portfolio#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://ashrafkhan.live\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Projects\",\"item\":\"https://ashrafkhan.live/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"My Portfolio\",\"item\":\"https://ashrafkhan.live/projects/my-portfolio\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/projects/my-portfolio#project\",\"name\":\"My Portfolio\",\"description\":\"My English/Arabic portfolio, with a full RTL layout, prerendered pages, a Postmark contact form behind Turnstile, a testimonials page, and pages for AI agents.\",\"url\":\"https://ashrafkhan.live/projects/my-portfolio\",\"image\":\"https://ashrafkhan.live/assets/og/projects/my-portfolio.jpg\",\"inLanguage\":\"en\",\"keywords\":\"Next.js, React, TypeScript, Tailwind CSS, Framer Motion, next-intl, Lenis, Sentry\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"My Portfolio\",\"url\":\"https://ashrafkhan.live\"}}]}"
        ]
      }
    },
    {
      "slug": "github-analytics",
      "title": "GitHub-Analytics",
      "shortDescription": "A GitHub personality and developer intelligence analyzer that transforms public GitHub...",
      "fullDescription": "A GitHub personality and developer intelligence analyzer that transforms public GitHub profile, repository, programming language, and activity data into an interactive developer report. Optional Google Gemini insights provide additional context, clearly separated from measured statistics.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "View Project",
      "backLabel": "Back to Projects",
      "chip": {
        "sectionLabel": "Certificates",
        "href": "/achievements#ultimate-react-course",
        "prefix": "Skills applied",
        "label": "The Ultimate React Course 2025"
      },
      "techStackLabel": "Tech Stack",
      "techIcons": [
        {
          "name": "HTML5",
          "colorClass": "text-orange-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"></path>"
          }
        },
        {
          "name": "CSS3",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63\"></path>"
          }
        },
        {
          "name": "JavaScript",
          "colorClass": "text-yellow-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Swiper",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.692c4.586 0 8.308 3.722 8.308 8.308 0 4.586-3.722 8.308-8.308 8.308-4.586 0-8.308-3.722-8.308-8.308 0-4.586 3.722-8.308 8.308-8.308z\"></path>"
          }
        },
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "Gemini API",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/GitHub-Analytics",
      "sourceLabel": "Source Code",
      "privateSourceLabel": null,
      "demoUrl": "https://github-analytics-liart.vercel.app/",
      "demoLabel": "Live Demo",
      "cta": {
        "prompt": "Need something like this?",
        "linkLabel": "Tell me about your project",
        "href": "/contact?intent=project&project=github-analytics"
      },
      "screenshots": [
        {
          "src": "/assets/projects/selectai/1.webp?v=2",
          "alt": "GitHub-Analytics: screenshot 1 of 3"
        },
        {
          "src": "/assets/projects/selectai/2.webp?v=2",
          "alt": "GitHub-Analytics: screenshot 2 of 3"
        },
        {
          "src": "/assets/projects/selectai/3.webp?v=2",
          "alt": "GitHub-Analytics: screenshot 3 of 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "Project Overview"
        },
        {
          "type": "paragraph",
          "html": "GitHub-Analytics is a GitHub personality and developer intelligence analyzer that transforms public GitHub profile, repository, language, and activity data into an interactive developer report. Understanding a developer's coding habits, collaboration patterns, and open-source contributions can be difficult when information is scattered across multiple GitHub pages."
        },
        {
          "type": "paragraph",
          "html": "The platform solves this by bringing developer insights, contribution analytics, repository statistics, and profile comparisons together in one place. Users can explore any public GitHub profile, compare two developers side by side, and visualize activity patterns through interactive charts and detailed reports."
        },
        {
          "type": "paragraph",
          "html": "Optional Google Gemini integration adds AI-generated perspectives, including developer summaries, lighthearted roasts, and neutral comparisons. AI interpretations are clearly separated from verified GitHub statistics to maintain transparency and distinguish measured data from generated insights."
        },
        {
          "type": "heading",
          "text": "Key Features"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">GitHub Profile Analyzer</strong>: Explore public developer profiles, repository statistics, followers, languages, stars, forks, and recent public events.",
            "<strong class=\"text-foreground font-semibold\">GitHub Activity Tracker</strong>: Track total commits, issues created, code reviews, and successfully merged pull requests.",
            "<strong class=\"text-foreground font-semibold\">Interactive Analytics</strong>: Visualize monthly contributions, cumulative activity trends, collaboration distribution, and repository-wise activity.",
            "<strong class=\"text-foreground font-semibold\">Advanced Time Filters</strong>: Analyze activity across all time, current year, last 12 months, last 6 months, last 30 days, or a custom date range.",
            "<strong class=\"text-foreground font-semibold\">Developer Comparison</strong>: Compare two GitHub profiles side by side, including repository statistics, programming languages, and public activity without declaring an overall winner.",
            "<strong class=\"text-foreground font-semibold\">AI-Powered Perspectives</strong>: Use Google Gemini to generate developer summaries, gentle roasts, and neutral comparison insights.",
            "<strong class=\"text-foreground font-semibold\">Recent Activity Timeline</strong>: Explore recently merged pull requests, created issues, and submitted code reviews.",
            "<strong class=\"text-foreground font-semibold\">Repository Insights</strong>: Identify active repositories, explore development patterns, and view repository-level contribution metrics.",
            "<strong class=\"text-foreground font-semibold\">Developer Highlights</strong>: Discover the most active repository, most active month, and average monthly contribution volume.",
            "<strong class=\"text-foreground font-semibold\">Theme Support</strong>: Switch between light and dark themes.",
            "<strong class=\"text-foreground font-semibold\">Responsive Interface</strong>: Optimized layouts for desktop and mobile devices.",
            "<strong class=\"text-foreground font-semibold\">Export &amp; Sharing</strong>: Print developer reports and download language-chart images.",
            "<strong class=\"text-foreground font-semibold\">Profile History</strong>: Quickly revisit recently analyzed GitHub profiles."
          ]
        },
        {
          "type": "heading",
          "text": "Technical Highlights"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">GitHub API Integration</strong>: Uses GitHub GraphQL and REST APIs to retrieve public profile, repository, language, and contribution data.",
            "<strong class=\"text-foreground font-semibold\">Vanilla JavaScript Architecture</strong>: Built with modular browser JavaScript, HTML, and CSS without frontend framework dependencies.",
            "<strong class=\"text-foreground font-semibold\">Node.js Backend</strong>: Uses native Node.js HTTP modules for the local development server.",
            "<strong class=\"text-foreground font-semibold\">Vercel Serverless Functions</strong>: Implements four production API entrypoints for deployment and API operations.",
            "<strong class=\"text-foreground font-semibold\">Google Gemini Integration</strong>: Provides optional AI-generated developer insights with structured response validation and Markdown compatibility.",
            "<strong class=\"text-foreground font-semibold\">Interactive Data Visualization</strong>: Presents contribution trends, collaboration metrics, and repository activity through charts.",
            "<strong class=\"text-foreground font-semibold\">Data Transparency</strong>: Clearly distinguishes public GitHub statistics from AI-generated interpretations and documents API coverage limitations.",
            "<strong class=\"text-foreground font-semibold\">Zero Runtime Dependencies</strong>: Uses native platform capabilities without additional runtime packages."
          ]
        },
        {
          "type": "heading",
          "text": "My Contributions"
        },
        {
          "type": "list",
          "items": [
            "Designed and developed the GitHub personality and developer intelligence analyzer.",
            "Integrated GitHub GraphQL and REST APIs to collect and analyze public developer data.",
            "Built interactive developer dashboards with profile statistics, repository insights, and activity visualizations.",
            "Implemented side-by-side developer profile comparison.",
            "Developed advanced activity tracking with customizable date filters.",
            "Integrated Google Gemini for optional AI-powered developer summaries and perspectives.",
            "Created responsive light and dark themes.",
            "Implemented printable reports, downloadable chart images, and recent profile history.",
            "Built the Node.js local server and configured Vercel serverless API endpoints."
          ]
        },
        {
          "type": "heading",
          "text": "Challenges & Solutions"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Challenge:</strong> GitHub provides extensive developer information across profiles, repositories, and contribution activity, making it difficult to understand overall development patterns and collaboration behavior from individual pages."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Solution:</strong> Integrated GitHub GraphQL and REST APIs into a centralized analytics platform with interactive visualizations, structured activity metrics, repository insights, and profile comparison. Added optional Gemini perspectives while keeping AI interpretations separate from measured statistics."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Result:</strong> A unified developer intelligence platform that transforms public GitHub data into understandable reports, helping users explore coding activity, repository contributions, collaboration patterns, and developer profiles."
        },
        {
          "type": "heading",
          "text": "Tech Stack"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> HTML5, CSS3, Vanilla JavaScript"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Backend:</strong> Node.js, Native HTTP Modules"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">APIs &amp; Data:</strong> GitHub GraphQL API, GitHub REST API"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">AI Integration:</strong> Google Gemini API"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Deployment:</strong> Vercel Serverless Functions"
        }
      ],
      "meta": {
        "title": "GitHub-Analytics | Ashraf Khan",
        "description": "Explore GitHub-Analytics, a developer intelligence analyzer transforming public GitHub profile, repository, language, and activity data into an interactive report with optional Google Gemini insights.",
        "keywords": "GitHub-Analytics, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/projects/github-analytics",
        "ogTitle": "GitHub-Analytics | Ashraf Khan",
        "ogDescription": "Explore GitHub-Analytics, a developer intelligence analyzer transforming public GitHub profile, repository, language, and activity data into an interactive report with optional Google Gemini insights.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/select-ai.jpg",
        "ogImageAlt": "GitHub-Analytics",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/projects/github-analytics#webpage\",\"url\":\"https://ashrafkhan.live/projects/github-analytics\",\"name\":\"GitHub-Analytics\",\"description\":\"Explore GitHub-Analytics, a developer intelligence analyzer transforming public GitHub profile, repository, language, and activity data into an interactive report with optional Google Gemini insights.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/projects/github-analytics#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/projects/github-analytics#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/projects/github-analytics#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://ashrafkhan.live\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Projects\",\"item\":\"https://ashrafkhan.live/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"GitHub-Analytics\",\"item\":\"https://ashrafkhan.live/projects/github-analytics\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/projects/github-analytics#project\",\"name\":\"GitHub-Analytics\",\"description\":\"A GitHub personality and developer intelligence analyzer that transforms public GitHub profile, repository, programming language, and activity data into an interactive developer report. Optional Google Gemini insights provide additional context, clearly separated from measured statistics.\",\"url\":\"https://ashrafkhan.live/projects/github-analytics\",\"image\":\"https://ashrafkhan.live/assets/og/projects/select-ai.jpg\",\"inLanguage\":\"en\",\"keywords\":\"Next.js, React, TypeScript, Tailwind CSS, Radix UI, next-intl, Framer Motion\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"GitHub-Analytics\",\"url\":\"https://github-analytics-liart.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "staynest",
      "title": "StayNest",
      "shortDescription": "A full-stack Airbnb-style hotel booking platform built with Spring Boot, React.js, and...",
      "fullDescription": "A full-stack Airbnb-style hotel booking platform built with Spring Boot, React.js, and MySQL, enabling users to search, book, and manage hotel stays. Features dedicated Guest, Host, and Admin dashboards, secure authentication, online payments with Stripe, hotel management, booking management, wishlist functionality, and Redis caching.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "View Project",
      "backLabel": "Back to Projects",
      "chip": {
        "sectionLabel": "Career",
        "href": "/career",
        "prefix": "Built during",
        "label": "Tap Academy"
      },
      "techStackLabel": "Tech Stack",
      "techIcons": [
        {
          "name": "HTML5",
          "colorClass": "text-orange-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"></path>"
          }
        },
        {
          "name": "CSS3",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63\"></path>"
          }
        },
        {
          "name": "JavaScript",
          "colorClass": "text-yellow-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Swiper",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.692c4.586 0 8.308 3.722 8.308 8.308 0 4.586-3.722 8.308-8.308 8.308-4.586 0-8.308-3.722-8.308-8.308 0-4.586 3.722-8.308 8.308-8.308z\"></path>"
          }
        },
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "Gemini API",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z\"></path>"
          }
        },
        {
          "name": "Spring Boot",
          "colorClass": "text-green-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M20.205 16.392c-2.469 3.289-7.741 2.179-11.122 2.338 0 0-.599.034-1.201.133 0 0 .228-.097.519-.198 2.374-.821 3.496-.986 4.939-1.727 2.71-1.388 5.408-4.413 5.957-7.555-1.032 3.025-4.17 5.628-7.021 6.679-1.955.722-5.492 1.424-5.493 1.424a5.25 5.25 0 0 1-.143-.076c-2.405-1.17-2.475-6.38 1.894-8.059 1.916-.736 3.747-.332 5.818-.825 2.208-.525 4.766-2.18 5.805-4.344 1.165 3.458 2.565 8.866.053 12.209zm.042-13.666c-.456 1.158-1.452 2.04-2.182 2.548a10.67 10.67 0 0 0-6.065-1.908c-5.891 0-10.667 4.776-10.667 10.667 0 2.931 1.184 5.586 3.101 7.513l.325.313c.265.242.541.471.829.685 4.491 3.314 10.89 2.668 14.588-1.801 3.153-3.812 2.927-9.665 1.177-15.146l-.045-.143-.105-.314c-.09-.266-.27-.754-.476-1.269l-.117-.285c-.092.212-.226.47-.363.84z\"></path>"
          }
        },
        {
          "name": "Java 21",
          "colorClass": "text-red-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639\"></path>"
          }
        },
        {
          "name": "Spring Security",
          "colorClass": "text-emerald-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l7 3.11v4.71c0 4.52-2.98 8.83-7 9.93-4.02-1.1-7-5.41-7-9.93V6.29l7-3.11zm-1.41 11.41l5.3-5.3-1.42-1.41-3.88 3.88-1.88-1.88-1.41 1.41 3.29 3.3z\"></path>"
          }
        },
        {
          "name": "Maven",
          "colorClass": "text-red-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M19.342 3.133c-1.186.103-2.502.536-3.788 1.25-.412.23-.822.495-1.224.79-.678-.46-1.46-.757-2.297-.86a5.975 5.975 0 0 0-3.368.587c-.957.475-1.787 1.182-2.404 2.049-.618.867-1.005 1.874-1.12 2.917L3 20.867h2.76l1.77-8.772c.13-.646.464-1.236.952-1.682a3.31 3.31 0 0 1 1.832-.835c.666-.074 1.341.06 1.918.382a3.19 3.19 0 0 1 1.307 1.385l-.95 4.714h2.76l1.163-5.764a3.38 3.38 0 0 1 .99-1.76c.517-.478 1.174-.79 1.877-.893.704-.103 1.425.008 2.062.317L22 5.475a6.03 6.03 0 0 0-2.658-2.342z\"></path>"
          }
        },
        {
          "name": "JWT Authentication",
          "colorClass": "text-pink-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M10.2 0v6.456L12 8.928l1.8-2.472V0zm3.6 6.456v3.072l2.904-.96L20.52 3.36l-2.928-2.136zm2.904 2.112l-1.8 2.496 2.928.936 6.144-1.992-1.128-3.432zM17.832 12l-2.928.936 1.8 2.496 6.144 1.992 1.128-3.432zm-1.128 3.432l-2.904-.96v3.072l3.792 5.232 2.928-2.136zM13.8 17.544L12 15.072l-1.8 2.472V24h3.6zm-3.6 0v-3.072l-2.904.96L3.48 20.64l2.928 2.136zm-2.904-2.112l1.8-2.496L6.168 12 .024 13.992l1.128 3.432zM6.168 12l2.928-.936-1.8-2.496-6.144-1.992-1.128 3.432zm1.128-3.432l2.904.96V6.456L6.408 1.224 3.48 3.36Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/StayNest-Fullstack-Projects",
      "sourceLabel": "Source Code",
      "privateSourceLabel": null,
      "demoUrl": "https://stay-nest-fullstack-projects.vercel.app/",
      "demoLabel": "Live Demo",
      "cta": {
        "prompt": "Need something like this?",
        "linkLabel": "Tell me about your project",
        "href": "/contact?intent=project&project=staynest"
      },
      "screenshots": [
        {
          "src": "/assets/projects/staynest/1.webp?v=2",
          "alt": "StayNest: screenshot 1 of 3"
        },
        {
          "src": "/assets/projects/staynest/2.webp?v=2",
          "alt": "StayNest: screenshot 2 of 3"
        },
        {
          "src": "/assets/projects/staynest/3.webp?v=2",
          "alt": "StayNest: screenshot 3 of 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "Project Overview"
        },
        {
          "type": "paragraph",
          "html": "StayNest is a full-stack Airbnb-style hotel booking platform built to simplify the process of discovering, booking, and managing hotel stays. It provides a seamless experience for Guests, Hosts, and Admins through dedicated dashboards, secure authentication, hotel management, online payments, and booking operations."
        },
        {
          "type": "paragraph",
          "html": "The platform allows guests to browse hotels, search by location, explore hotel details and galleries, manage wishlists, and book accommodations securely. Hosts can manage their hotel listings, rooms, bookings, and revenue, while administrators oversee platform activity, users, and hotel operations."
        },
        {
          "type": "paragraph",
          "html": "I built StayNest as a full-stack application using Next.js, React, TypeScript, Spring Boot, Java 21, and PostgreSQL, integrating modern frontend technologies with a secure REST API backend."
        },
        {
          "type": "heading",
          "text": "Key Features"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Authentication &amp; Authorization</strong>: User registration, login, password recovery, JWT authentication, and role-based access for Guests, Hosts, and Admins.",
            "<strong class=\"text-foreground font-semibold\">Hotel Discovery</strong>: Browse hotels, search by location, filter results, sort listings, and explore detailed hotel information with image galleries and Google Maps integration.",
            "<strong class=\"text-foreground font-semibold\">Hotel Management</strong>: Hosts can create, update, view, and delete hotel listings and manage room information.",
            "<strong class=\"text-foreground font-semibold\">Booking Management</strong>: Hotel reservations, booking confirmations, booking history, guest trips, and host-side booking management.",
            "<strong class=\"text-foreground font-semibold\">Wishlist</strong>: Save favorite hotels, remove saved properties, and maintain a persistent wishlist.",
            "<strong class=\"text-foreground font-semibold\">Online Payments</strong>: Stripe integration with a secure checkout experience and dedicated payment success and failure handling.",
            "<strong class=\"text-foreground font-semibold\">Guest Dashboard</strong>: Manage personal profiles, saved hotels, and upcoming or previous trips.",
            "<strong class=\"text-foreground font-semibold\">Host Dashboard</strong>: Manage hotels, rooms, reservations, and monitor revenue through dashboard analytics.",
            "<strong class=\"text-foreground font-semibold\">Admin Dashboard</strong>: Platform analytics, user management, and hotel monitoring."
          ]
        },
        {
          "type": "heading",
          "text": "Technical Highlights"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Full-Stack Architecture</strong>: Developed a modern frontend using Next.js 15, React 19, and TypeScript, connected to a Spring Boot REST API backend.",
            "<strong class=\"text-foreground font-semibold\">Secure Authentication</strong>: Implemented JWT-based authentication with Spring Security and role-based authorization for different user types.",
            "<strong class=\"text-foreground font-semibold\">REST API Development</strong>: Built backend functionality using Spring Web, Spring Data JPA, and Java 21.",
            "<strong class=\"text-foreground font-semibold\">Database Management</strong>: Designed and managed relational data using PostgreSQL and Hibernate/JPA.",
            "<strong class=\"text-foreground font-semibold\">Payment Integration</strong>: Integrated Stripe Java SDK and Stripe JS to support checkout and payment result handling.",
            "<strong class=\"text-foreground font-semibold\">Frontend State Management</strong>: Used Zustand and TanStack Query for application state and server-side data management.",
            "<strong class=\"text-foreground font-semibold\">Form Validation</strong>: Implemented form handling and validation using React Hook Form and Zod.",
            "<strong class=\"text-foreground font-semibold\">UI Development</strong>: Built responsive interfaces using Tailwind CSS 4, ShadCN UI, and Radix UI.",
            "<strong class=\"text-foreground font-semibold\">API Documentation</strong>: Integrated SpringDoc OpenAPI (Swagger) for REST API documentation and testing.",
            "<strong class=\"text-foreground font-semibold\">User Experience</strong>: Added Framer Motion animations, React Hot Toast notifications, and Recharts for dashboard visualizations."
          ]
        },
        {
          "type": "heading",
          "text": "My Contributions"
        },
        {
          "type": "list",
          "items": [
            "Designed and developed the full-stack hotel booking application using Next.js, React, TypeScript, Spring Boot, and PostgreSQL.",
            "Built dedicated interfaces and workflows for Guests, Hosts, and Admins.",
            "Implemented hotel discovery features, including search, location filtering, sorting, hotel details, and image galleries.",
            "Developed hotel and room management functionality for hosts.",
            "Implemented booking workflows, reservation management, booking history, and guest trip tracking.",
            "Integrated JWT authentication and role-based access control using Spring Security.",
            "Implemented persistent wishlists and user profile management.",
            "Integrated Stripe for online payments, including checkout and payment result handling.",
            "Developed responsive dashboards with analytics and data visualizations."
          ]
        },
        {
          "type": "heading",
          "text": "Challenges & Solutions"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Challenge:</strong> Building a multi-role hotel booking platform required coordinating different user workflows, including hotel discovery, reservations, property management, and administration."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Solution:</strong> Structured the application around separate Guest, Host, and Admin dashboards, supported by role-based authorization and dedicated backend APIs. Integrated PostgreSQL for persistent data management and Stripe for payment processing."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Result:</strong> Developed a comprehensive full-stack hotel booking platform that brings hotel discovery, reservations, payments, property management, and administrative operations together in one application."
        },
        {
          "type": "heading",
          "text": "Tech Stack"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> Next.js 15, React 19, TypeScript, Tailwind CSS 4, ShadCN UI, Radix UI, Framer Motion, React Hook Form, Zod, Axios, Zustand, TanStack Query, React Hot Toast, Recharts, Google Maps API, Stripe JS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Backend:</strong> Java 21, Spring Boot 4, Spring Web, Spring Security, Spring Data JPA, Hibernate, JWT Authentication, ModelMapper, Lombok, SpringDoc OpenAPI (Swagger), Stripe Java SDK"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Database:</strong> PostgreSQL"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Build Tool:</strong> Maven"
        }
      ],
      "meta": {
        "title": "StayNest | Ashraf Khan",
        "description": "Explore StayNest, a full-stack Airbnb-style hotel booking platform built with Spring Boot, React.js, and MySQL featuring Guest, Host, and Admin dashboards, Stripe payments, and Redis caching.",
        "keywords": "StayNest, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/projects/staynest",
        "ogTitle": "StayNest | Ashraf Khan",
        "ogDescription": "Explore StayNest, a full-stack Airbnb-style hotel booking platform built with Spring Boot, React.js, and MySQL featuring Guest, Host, and Admin dashboards, Stripe payments, and Redis caching.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/nexus-social.jpg",
        "ogImageAlt": "StayNest",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/projects/staynest#webpage\",\"url\":\"https://ashrafkhan.live/projects/staynest\",\"name\":\"StayNest\",\"description\":\"Explore StayNest, a full-stack Airbnb-style hotel booking platform built with Spring Boot, React.js, and MySQL featuring Guest, Host, and Admin dashboards, Stripe payments, and Redis caching.\",\"inLanguage\":\"en\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/projects/staynest#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/projects/staynest#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/projects/staynest#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://ashrafkhan.live\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Projects\",\"item\":\"https://ashrafkhan.live/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"StayNest\",\"item\":\"https://ashrafkhan.live/projects/staynest\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/projects/staynest#project\",\"name\":\"StayNest\",\"description\":\"A full-stack Airbnb-style hotel booking platform built with Spring Boot, React.js, and MySQL, enabling users to search, book, and manage hotel stays. Features dedicated Guest, Host, and Admin dashboards, secure authentication, online payments with Stripe, hotel management, booking management, wishlist functionality, and Redis caching.\",\"url\":\"https://ashrafkhan.live/projects/staynest\",\"image\":\"https://ashrafkhan.live/assets/og/projects/nexus-social.jpg\",\"inLanguage\":\"en\",\"keywords\":\"Next.js, React, TypeScript, Spring Boot, Java, PostgreSQL, Stripe\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ]
      }
    }
  ],
  "ar": [
    {
      "slug": "foodhub",
      "title": "FoodHub",
      "shortDescription": "منصة متكاملة وحديثة لطلب الطعام وإدارة المطاعم، متجاوبة بالكامل...",
      "fullDescription": "منصة متكاملة وحديثة لطلب الطعام وإدارة المطاعم، مصمّمة ومبنية من الصفر: تطبيق Full-Stack يضم طلب العملاء وإدارة المطاعم والمصادقة الآمنة ولوحات تحكم المسؤولين باستخدام Java وJakarta Servlet/JSP وJDBC وMySQL.",
      "featured": true,
      "featuredLabel": "مميز",
      "hoverLabel": "عرض المشروع",
      "backLabel": "العودة للمشاريع",
      "chip": {
        "sectionLabel": "المسار المهني",
        "href": "/ar/career",
        "prefix": "بُني خلالها",
        "label": "Tap Academy"
      },
      "techStackLabel": "التقنيات المستخدمة",
      "techIcons": [
        {
          "name": "Java",
          "colorClass": "text-red-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639\"></path>"
          }
        },
        {
          "name": "HTML5",
          "colorClass": "text-orange-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"></path>"
          }
        },
        {
          "name": "CSS3",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63\"></path>"
          }
        },
        {
          "name": "JavaScript",
          "colorClass": "text-yellow-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"></path>"
          }
        },
        {
          "name": "MySQL",
          "colorClass": "text-cyan-700",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z\"></path>"
          }
        },
        {
          "name": "BCrypt",
          "colorClass": "text-emerald-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "none",
            "stroke": "currentColor",
            "strokeWidth": "2",
            "strokeLinecap": "round",
            "strokeLinejoin": "round",
            "innerHtml": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path><path d=\"m9 12 2 2 4-4\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/Food-Hub",
      "sourceLabel": "الكود المصدري",
      "privateSourceLabel": null,
      "demoUrl": "https://food-hub-ozgb.onrender.com/",
      "demoLabel": "معاينة مباشرة",
      "cta": {
        "prompt": "تحتاج شيئاً مشابهاً؟",
        "linkLabel": "أخبرني عن مشروعك",
        "href": "/ar/contact?intent=project&project=foodhub"
      },
      "screenshots": [
        {
          "src": "/assets/projects/besterra-group/1.webp?v=2",
          "alt": "FoodHub: لقطة شاشة 1 من 3"
        },
        {
          "src": "/assets/projects/besterra-group/2.webp?v=2",
          "alt": "FoodHub: لقطة شاشة 2 من 3"
        },
        {
          "src": "/assets/projects/besterra-group/3.webp?v=2",
          "alt": "FoodHub: لقطة شاشة 3 من 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "نظرة عامة على المشروع"
        },
        {
          "type": "paragraph",
          "html": "FoodHub هي منصة متكاملة لطلب الطعام عبر الإنترنت مصمّمة ومبنية من الصفر باستخدام تقنيات Java Web. توفّر المنصة تجربة طلب سلسة تتيح للعملاء استكشاف الأصناف والبحث في القوائم وإدارة سلة التسوق وإتمام الطلبات وتتبع سجل الطلبات."
        },
        {
          "type": "paragraph",
          "html": "يتضمّن التطبيق واجهتين مخصّصتين: منصة طلب طعام للعملاء، ولوحة تحكم للمسؤول لإدارة الأصناف والتصنيفات والمستخدمين والطلبات."
        },
        {
          "type": "paragraph",
          "html": "صمّمتُ وطوّرتُ FoodHub مع التركيز على البنية النظيفة والمصادقة الآمنة وإدارة قواعد البيانات ووظائف التجارة الإلكترونية الأساسية باستخدام Java 17 وJakarta Servlet/JSP وJDBC وMySQL دون الاعتماد على أطر إضافية."
        },
        {
          "type": "heading",
          "text": "الميزات الرئيسية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">تجربة العميل:</strong> التسجيل، تسجيل الدخول، تصفّح الأطعمة، الأطباق الشائعة، التصفّح حسب التصنيف، وصفحات التفاصيل.",
            "<strong class=\"text-foreground font-semibold\">قائمة ذكية:</strong> البحث، التصفية حسب التصنيف، تصفية الأطباق النباتية فقط، والترتيب حسب السعر والتقييم.",
            "<strong class=\"text-foreground font-semibold\">سلة التسوق:</strong> إضافة الأصناف وتحديث الكميات وإزالة المنتجات وإفراغ السلة.",
            "<strong class=\"text-foreground font-semibold\">إتمام الطلب والدفع:</strong> تفاصيل التوصيل، الدفع عند الاستلام، وبوابة دفع تجريبية عبر UPI/البطاقة.",
            "<strong class=\"text-foreground font-semibold\">المفضلة:</strong> حفظ الأطباق المفضلة وإدارة قائمة مخصّصة لها.",
            "<strong class=\"text-foreground font-semibold\">إدارة الطلبات:</strong> تقديم الطلبات وسجل الطلبات وتتبع الحالة بالتفصيل.",
            "<strong class=\"text-foreground font-semibold\">الملف الشخصي:</strong> تحديث البيانات الشخصية ورقم الهاتف وعنوان التوصيل.",
            "<strong class=\"text-foreground font-semibold\">لوحة تحكم المسؤول:</strong> إحصائيات للمستخدمين والأصناف والتصنيفات والطلبات والإيرادات.",
            "<strong class=\"text-foreground font-semibold\">إدارة الأطعمة:</strong> إضافة الأصناف وعرضها والبحث فيها وتعديلها وحذفها وتحديث توفرها.",
            "<strong class=\"text-foreground font-semibold\">إدارة التصنيفات:</strong> إنشاء تصنيفات الأطعمة وتحديثها وحذفها بأمان.",
            "<strong class=\"text-foreground font-semibold\">إدارة الطلبات:</strong> عرض الطلبات وتصفيتها حسب الحالة وتحديث حالة الطلب.",
            "<strong class=\"text-foreground font-semibold\">إدارة المستخدمين:</strong> البحث عن المستخدمين وتفعيل أو تعطيل حسابات العملاء."
          ]
        },
        {
          "type": "heading",
          "text": "أبرز الجوانب التقنية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">معمارية Java Web:</strong> مطوّر باستخدام Java 17 وJakarta Servlets 6.0 وJSP 3.1 وJSTL 3.0.",
            "<strong class=\"text-foreground font-semibold\">تكامل قاعدة البيانات:</strong> MySQL مع JDBC وMySQL Connector/J لعمليات بيانات موثوقة.",
            "<strong class=\"text-foreground font-semibold\">مصادقة آمنة:</strong> تشفير كلمات المرور بخوارزمية BCrypt عبر jBCrypt 0.4.",
            "<strong class=\"text-foreground font-semibold\">أمان التطبيق:</strong> حماية CSRF، ومنع تثبيت الجلسة، ومرشحات المصادقة، والتحقق من ملكية الموارد.",
            "<strong class=\"text-foreground font-semibold\">منع حقن SQL:</strong> استخدام PreparedStatement لجميع عمليات قاعدة البيانات.",
            "<strong class=\"text-foreground font-semibold\">الحماية من XSS:</strong> استخدام JSTL c:out لعرض مدخلات المستخدمين بأمان.",
            "<strong class=\"text-foreground font-semibold\">إدارة الجلسات:</strong> معالجة آمنة لجلسات العملاء والمسؤولين.",
            "<strong class=\"text-foreground font-semibold\">معالجة الأخطاء:</strong> صفحات خطأ مخصصة 404 و500 دون كشف تفاصيل النظام.",
            "<strong class=\"text-foreground font-semibold\">النشر:</strong> حزمة Fat JAR عبر Maven Shade Plugin والنشر على Render مع Apache Tomcat 10.1.",
            "<strong class=\"text-foreground font-semibold\">استضافة قاعدة البيانات:</strong> Aiven MySQL."
          ]
        },
        {
          "type": "heading",
          "text": "مساهماتي"
        },
        {
          "type": "list",
          "items": [
            "تصميم وتطوير تطبيق FoodHub بالكامل من الصفر.",
            "تنفيذ تسجيل العملاء وتسجيل الدخول والمصادقة وإدارة الملف الشخصي.",
            "تطوير تصفّح قائمة الطعام والبحث والتصفية والفرز.",
            "بناء وحدات سلة التسوق والمفضلة والدفع وإدارة الطلبات.",
            "ربط MySQL عبر JDBC وتنفيذ عمليات قاعدة البيانات.",
            "تطوير لوحة تحكم مخصصة للمسؤول لإدارة الأطعمة والتصنيفات والمستخدمين والطلبات.",
            "تطبيق تشفير BCrypt وحماية CSRF وإدارة الجلسات الآمنة.",
            "تطبيق أساليب الوقاية من حقن SQL وهجمات XSS.",
            "إعداد حزمة Maven ونشر التطبيق على Render."
          ]
        },
        {
          "type": "heading",
          "text": "التحديات والحلول"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التحدي:</strong> إدارة طلبات العملاء وعمليات سلة التسوق ومخزون الأصناف مع الحفاظ على اتساق سجلات قاعدة البيانات."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحل:</strong> تنفيذ عمليات JDBC منظمة باستخدام PreparedStatements ووحدات منفصلة لإدارة السلة والأصناف والطلبات."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النتيجة:</strong> مسار عمل متكامل لطلب الطعام مع تفاعلات موثوقة مع قاعدة البيانات وبنية تطبيق منظمة."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التحدي:</strong> حماية بيانات العملاء والوقاية من ثغرات تطبيقات الويب الشائعة."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحل:</strong> تطبيق تشفير BCrypt ورموز CSRF ومرشحات المصادقة وتدوير الجلسات والتحقق من ملكية الموارد والحماية من XSS."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النتيجة:</strong> تعزيز أمان التطبيق وتطبيق ممارسات الأمان الأساسية في تطبيق Java Web."
        },
        {
          "type": "heading",
          "text": "التقنيات المستخدمة"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الخلفية (Backend):</strong> Java 17، Jakarta Servlet 6.0، JSP 3.1، JSTL 3.0، JDBC"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الواجهة الأمامية (Frontend):</strong> HTML5، CSS3، JavaScript"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">قاعدة البيانات:</strong> MySQL 8.0+، MySQL Connector/J 9.1.0، Aiven MySQL"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الأمان:</strong> BCrypt، حماية CSRF، إدارة الجلسات، مرشحات المصادقة، PreparedStatement"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الخادم:</strong> Apache Tomcat 10.1.28 (مدمج)"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">البناء والتحزيم:</strong> Apache Maven 3.8+، Maven Shade Plugin، Fat JAR"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النشر والبنية التحتية:</strong> Docker، Render، Aiven MySQL"
        }
      ],
      "meta": {
        "title": "FoodHub | أشرف خان",
        "description": "استكشف FoodHub، منصة متكاملة لطلب الطعام وإدارة المطاعم مبنية بـ Java وJakarta Servlet/JSP وJDBC وMySQL.",
        "keywords": "FoodHub, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/ar/projects/foodhub",
        "ogTitle": "FoodHub | أشرف خان",
        "ogDescription": "استكشف FoodHub، منصة متكاملة لطلب الطعام وإدارة المطاعم مبنية بـ Java وJakarta Servlet/JSP وJDBC وMySQL.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/besterra-group.jpg?v=2",
        "ogImageAlt": "FoodHub",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"أشرف خان\",\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\",\"أشرف خان\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/ar/projects/foodhub#webpage\",\"url\":\"https://ashrafkhan.live/ar/projects/foodhub\",\"name\":\"FoodHub\",\"description\":\"استكشف FoodHub، منصة متكاملة لطلب الطعام وإدارة المطاعم مبنية بـ Java وJakarta Servlet/JSP وJDBC وMySQL.\",\"inLanguage\":\"ar\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/ar/projects/foodhub#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/ar/projects/foodhub#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/ar/projects/foodhub#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://ashrafkhan.live/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المشاريع\",\"item\":\"https://ashrafkhan.live/ar/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"FoodHub\",\"item\":\"https://ashrafkhan.live/ar/projects/foodhub\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/ar/projects/foodhub#project\",\"name\":\"FoodHub\",\"description\":\"منصة متكاملة لطلب الطعام وإدارة المطاعم مبنية بـ Java وJakarta Servlet/JSP وJDBC وMySQL.\",\"url\":\"https://ashrafkhan.live/ar/projects/foodhub\",\"image\":\"https://ashrafkhan.live/assets/og/projects/besterra-group.jpg?v=2\",\"inLanguage\":\"ar\",\"keywords\":\"Java, HTML5, CSS3, JavaScript, MySQL, BCrypt\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"FoodHub\",\"url\":\"https://food-hub-ozgb.onrender.com/\"}}]}"
        ]
      }
    },
    {
      "slug": "medinex-ai-health-app",
      "title": "MediNex-AI-Health-App",
      "shortDescription": "منصة رعاية صحية مدعومة بالذكاء الاصطناعي لتحليل الأعراض وفهم التقارير الطبية...",
      "fullDescription": "منصة رعاية صحية مدعومة بالذكاء الاصطناعي — رفيقك الصحي الذكي لتحليل الأعراض، واستخلاص رؤى التقارير الطبية، وتقديم الإرشاد الصحي المخصص.",
      "featured": true,
      "featuredLabel": "مميز",
      "hoverLabel": "عرض المشروع",
      "backLabel": "العودة للمشاريع",
      "chip": {
        "sectionLabel": "التعليم",
        "href": "/ar/career#education",
        "prefix": "مشروع التخرج",
        "label": "University of India"
      },
      "techStackLabel": "التقنيات المستخدمة",
      "techIcons": [
        {
          "name": "React 18",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "Vite",
          "colorClass": "text-purple-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Node.js (ESM)",
          "colorClass": "text-green-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z\"></path>"
          }
        },
        {
          "name": "Express",
          "colorClass": "text-neutral-800 dark:text-neutral-200",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z\"></path>"
          }
        },
        {
          "name": "Mongoose",
          "colorClass": "text-red-700 dark:text-red-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.014 7.37a9.162 9.162 0 0 0-.808.025c-.218.017-.434.072-.65.11.229.118.456.213.68.315.225.103.436.232.629.387-.253-.097-.499-.208-.752-.298a8.046 8.046 0 0 0-1.624-.421c-.273-.037-.546-.073-.819.005-.276.078-.354.18-.38.458-.04.46.098.887.281 1.298a4.432 4.432 0 0 0 1.185 1.573c.391.335.825.598 1.305.787.136.053.274.103.411.155l-.009.032c-.263-.072-.532-.126-.787-.22a4.14 4.14 0 0 1-1.222-.73 4.16 4.16 0 0 1-1.007-1.22 3.43 3.43 0 0 1-.43-1.609l-.012.005C4.891 7.488.402 11.595.035 11.94l-.034.014c-.002.005 0 .01.003.016L0 11.974l.005-.002c.004.008.01.016.013.024.087-.019.173-.042.26-.054l.069-.01c.324-.115.655-.205.997-.253.484-.069.985-.159 1.48-.156.468.002.943.074 1.402.153.129.022.255.052.38.087.335.075.65.21.933.391l.06.03c.403.19.758.47 1.038.811.052.057.141.116.187.178.096.114.142.236.303.363v-1.737h2.01l.939 1.733.942-1.733h2.07v3.357l.343-.226s.375-1 2.116-1.14l1.996-.064c-.308-.637-.307-.637-.159-.83.147-.19 1.28-.314 1.48-.433l2.912-.588c.007-.022.015.012.03.007.072-.022.147-.037.25-.061l.66-.16c.042-.025.093-.034.14-.05.308-.107.577-.245.726-.573.145-.319.339-.616.41-.967.022-.111.003-.208-.078-.288-.097-.096-.222-.138-.35-.171-.421-.173-.84-.35-1.264-.513-.261-.101-.529-.185-.795-.27a30.574 30.574 0 0 0-.794-.243c-.244-.072-.49-.138-.736-.205-.24-.066-.48-.133-.72-.192-.282-.07-.565-.13-.847-.195-.215-.05-.428-.102-.644-.146-.234-.047-.47-.089-.706-.13-.302-.053-.602-.112-.905-.153-.366-.05-.734-.082-1.101-.125-.345-.04-.691-.065-1.038-.07zm-3.303.767a.154.154 0 0 1 .056.007c.42.13.83.277 1.216.491.365.203.695.45.979.756.012.013.02.028.036.05l-.645-.293-.021.026.37.551-.022.022a1.986 1.986 0 0 0-.665-.322l-.02.02.633.74-.416-.136-.017.02c.163.27.376.505.58.775-.354-.2-.665-.42-.956-.669a4.488 4.488 0 0 1-1.01-1.185c-.107-.19-.201-.385-.222-.606a.468.468 0 0 1 .011-.15.123.123 0 0 1 .057-.064z\"></path>"
          }
        },
        {
          "name": "Docker",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/MediNex-AI-Health-App",
      "sourceLabel": "الكود المصدري",
      "privateSourceLabel": null,
      "demoUrl": "https://medi-nex-ai-health-apps.vercel.app/",
      "demoLabel": "معاينة مباشرة",
      "cta": {
        "prompt": "تحتاج شيئاً مشابهاً؟",
        "linkLabel": "أخبرني عن مشروعك",
        "href": "/ar/contact?intent=project&project=medinex-ai-health-app"
      },
      "screenshots": [
        {
          "src": "/assets/projects/holme/holme-engineering-homepage-desktop.webp?v=2",
          "alt": "MediNex-AI-Health-App: لقطة شاشة 1 من 3"
        },
        {
          "src": "/assets/projects/holme/holme-engineering-mobile-pages.webp?v=2",
          "alt": "MediNex-AI-Health-App: لقطة شاشة 2 من 3"
        },
        {
          "src": "/assets/projects/holme/holme-engineering-cms-content-editor.webp?v=2",
          "alt": "MediNex-AI-Health-App: لقطة شاشة 3 من 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "نظرة عامة على المشروع"
        },
        {
          "type": "paragraph",
          "html": "تجمع منصة MediNex خدمات الرعاية الصحية الأساسية في منصة ذكية واحدة، مما يساعد المستخدمين على فهم أعراضهم وتحليل التقارير الطبية والعثور على الأطباء المتخصصين والحصول على إرشاد صحي مدعوم بالذكاء الاصطناعي."
        },
        {
          "type": "heading",
          "text": "الميزات الرئيسية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">معرض الأطباء المتخصصين:</strong> عرض تفاعلي متحرك عبر Swiper لملفات الأطباء وتقييماتهم وانتماءاتهم للمستشفيات عبر واجهة برمجة الأطباء.",
            "<strong class=\"text-foreground font-semibold\">فاحص الأعراض بالذكاء الاصطناعي والفرز الطارئ:</strong> تحليلات للحالات مع درجات الثقة وتوصيات التخصص وسياق التاريخ المرضي وتنبيهات الطوارئ الفورية.",
            "<strong class=\"text-foreground font-semibold\">الباحث الذكي عن المستشفيات والأطباء:</strong> استكشاف المستشفيات والمتخصصين القريبين باستخدام نطاق البحث والتصفية حسب التخصص مع خرائط OpenStreetMap أو Google Maps.",
            "<strong class=\"text-foreground font-semibold\">محلّل التقارير الطبية:</strong> رفع ملفات PDF وJPG وPNG وTXT بالسحب والإفلات مع استخراج النص بتقنية OCR عبر Tesseract.js وجداول تحليل المؤشرات الحيوية والخطوات السريرية التالية.",
            "<strong class=\"text-foreground font-semibold\">مساعد الدردشة الصحية على مدار الساعة:</strong> محادثات طبية تفاعلية مدعومة بـ Google Gemini وOpenAI مع استجابات بديلة ذكية.",
            "<strong class=\"text-foreground font-semibold\">لوحة المؤشرات الصحية التنفيذية:</strong> عدّادات أداء حية وسجل النشاط الصحي وتحليلات تفاعلية للسجلات الطبية باستخدام Chart.js.",
            "<strong class=\"text-foreground font-semibold\">المصادقة وملف المريض:</strong> مصادقة JWT آمنة وإدارة الملف الشخصي والطبي وتفاصيل فصيلة الدم والأمراض المزمنة وتفضيلات الإشعارات."
          ]
        },
        {
          "type": "heading",
          "text": "دوري في المشروع"
        },
        {
          "type": "list",
          "items": [
            "تصميم وتطوير منصة رعاية صحية متكاملة باستخدام React وVite وTailwind CSS وNode.js وExpress.",
            "تنفيذ فحص الأعراض المدعوم بالذكاء الاصطناعي مع تحليل الثقة وتنبيهات الطوارئ.",
            "دمج واجهات Google Gemini وOpenAI لتشغيل المحادثات الصحية الذكية.",
            "تطوير محلّل تقارير طبية يدعم صيغ ملفات متعددة مع استخراج النص عبر OCR وتحليل المؤشرات الحيوية.",
            "بناء ميزة اكتشاف المستشفيات والمتخصصين مع التصفية الجغرافية وتكامل الخرائط التفاعلية.",
            "تنفيذ مصادقة آمنة باستخدام JWT وbcryptjs مع إدارة ملف المريض والتاريخ المرضي.",
            "تطوير لوحات تحكم صحية تفاعلية بمؤشرات أداء حية ورسوم بيانية عبر Chart.js.",
            "تنفيذ رفع الملفات وتحديد معدل الطلبات والتحقق من صحة الطلبات في الخادم.",
            "إضافة تكامل MongoDB مع بديل تلقائي لقاعدة بيانات JSON محلية للتشغيل السلس.",
            "تهيئة التطبيق للنشر باستخدام Docker وNginx وRender وVercel وNetlify."
          ]
        },
        {
          "type": "heading",
          "text": "التحديات والحلول"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التحدي:</strong> غالباً ما تكون المعلومات الصحية متفرقة بين منصات متعددة، مما يصعّب على المستخدمين تقييم الأعراض وتفسير التقارير والبحث عن الأطباء في مكان واحد."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحل:</strong> تطوير MediNex كمنصة رعاية صحية موحّدة تجمع فرز الأعراض وتحليل التقارير والدردشة الذكية واكتشاف المستشفيات وإدارة ملف المريض، مع دمج Gemini وOpenAI وTesseract.js وخدمات الخرائط."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النتيجة:</strong> توفير تجربة رعاية صحية متكاملة تتيح للمستخدمين استكشاف الأعراض وفهم تقاريرهم الطبية والوصول إلى المتخصصين وإدارة معلوماتهم الصحية من منصة تفاعلية واحدة."
        },
        {
          "type": "heading",
          "text": "التقنيات المستخدمة"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الواجهة الأمامية (Frontend):</strong> React 18، Vite، Tailwind CSS، Heroicons، Swiper، Chart.js، React Hot Toast، Axios"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الخلفية (Backend):</strong> Node.js (ESM)، Express.js، Mongoose، Multer، Tesseract.js، JWT، bcryptjs، express-rate-limit"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">قاعدة البيانات:</strong> MongoDB، مع بديل قاعدة بيانات JSON محلية"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الذكاء الاصطناعي والخرائط:</strong> Google Gemini API، OpenAI REST API، Google Maps Places API، Google Maps JavaScript API، OpenStreetMap Nominatim"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الاختبارات:</strong> Jest، Supertest، ESLint"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النشر والبنية التحتية:</strong> Docker، Docker Compose، Nginx، Render Blueprint، Vercel، Netlify"
        }
      ],
      "meta": {
        "title": "MediNex-AI-Health-App | أشرف خان",
        "description": "استكشف MediNex-AI-Health-App، منصة رعاية صحية ذكية لتحليل الأعراض وقراءة التقارير الطبية واكتشاف الأطباء مبنية بـ React وNode.js وGemini وMongoDB.",
        "keywords": "MediNex-AI-Health-App, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/ar/projects/medinex-ai-health-app",
        "ogTitle": "MediNex-AI-Health-App | أشرف خان",
        "ogDescription": "استكشف MediNex-AI-Health-App، منصة رعاية صحية ذكية لتحليل الأعراض وقراءة التقارير الطبية واكتشاف الأطباء مبنية بـ React وNode.js وGemini وMongoDB.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/holme-engineering.jpg?v=2",
        "ogImageAlt": "MediNex-AI-Health-App",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"أشرف خان\",\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\",\"أشرف خان\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/ar/projects/medinex-ai-health-app#webpage\",\"url\":\"https://ashrafkhan.live/ar/projects/medinex-ai-health-app\",\"name\":\"MediNex-AI-Health-App\",\"description\":\"استكشف MediNex-AI-Health-App، منصة رعاية صحية ذكية لتحليل الأعراض وقراءة التقارير الطبية واكتشاف الأطباء مبنية بـ React وNode.js وGemini وMongoDB.\",\"inLanguage\":\"ar\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/ar/projects/medinex-ai-health-app#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/ar/projects/medinex-ai-health-app#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/ar/projects/medinex-ai-health-app#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://ashrafkhan.live/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المشاريع\",\"item\":\"https://ashrafkhan.live/ar/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"MediNex-AI-Health-App\",\"item\":\"https://ashrafkhan.live/ar/projects/medinex-ai-health-app\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/ar/projects/medinex-ai-health-app#project\",\"name\":\"MediNex-AI-Health-App\",\"description\":\"منصة رعاية صحية مدعومة بالذكاء الاصطناعي لتحليل الأعراض واستخلاص رؤى التقارير الطبية واكتشاف المتخصصين.\",\"url\":\"https://ashrafkhan.live/ar/projects/medinex-ai-health-app\",\"image\":\"https://ashrafkhan.live/assets/og/projects/holme-engineering.jpg?v=2\",\"inLanguage\":\"ar\",\"keywords\":\"React 18, Vite, Tailwind CSS, Node.js (ESM), Express, Mongoose, Docker\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"MediNex-AI-Health-App\",\"url\":\"https://medi-nex-ai-health-apps.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "pdf-banao",
      "title": "PDF Banao",
      "shortDescription": "منصة أدوات PDF مبنية بـ React وTypeScript وVite: منصة سريعة وأنيقة وعصرية توفر أدوات أساسية...",
      "fullDescription": "منصة أدوات PDF مبنية بـ React وTypeScript وVite: منصة سريعة وأنيقة وعصرية توفر أدوات أساسية لإدارة المستندات وتحريرها وتحويلها وتعزيز الإنتاجية.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "عرض المشروع",
      "backLabel": "العودة للمشاريع",
      "chip": {
        "sectionLabel": "المسار المهني",
        "href": "/ar/career",
        "prefix": "بُني لصالح",
        "label": "Tap Academy"
      },
      "techStackLabel": "التقنيات المستخدمة",
      "techIcons": [
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "TypeScript",
          "colorClass": "text-blue-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z\"></path>"
          }
        },
        {
          "name": "Vite",
          "colorClass": "text-purple-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Vercel",
          "colorClass": "text-neutral-800 dark:text-neutral-200",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"m12 1.608 12 20.784H0Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/PDF-Banao",
      "sourceLabel": "الكود المصدري",
      "privateSourceLabel": null,
      "demoUrl": "https://pdf-banao-beta.vercel.app/",
      "demoLabel": "معاينة مباشرة",
      "cta": {
        "prompt": "تحتاج شيئاً مشابهاً؟",
        "linkLabel": "أخبرني عن مشروعك",
        "href": "/ar/contact?intent=project&project=pdf-banao"
      },
      "screenshots": [
        {
          "src": "/assets/projects/trainer-os/1.webp?v=2",
          "alt": "PDF Banao: لقطة شاشة 1 من 3"
        },
        {
          "src": "/assets/projects/trainer-os/2.webp?v=2",
          "alt": "PDF Banao: لقطة شاشة 2 من 3"
        },
        {
          "src": "/assets/projects/trainer-os/3.webp?v=2",
          "alt": "PDF Banao: لقطة شاشة 3 من 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "نظرة عامة على المشروع"
        },
        {
          "type": "paragraph",
          "html": "PDF Banao هو منصة أدوات شاملة لملفات PDF والمستندات، صُمّمت لتجعل إدارة المستندات اليومية بسيطة وسريعة وسهلة الوصول، حيث تجمع بين أدوات تحرير PDF والتحويل والضغط والأدوات المساعدة الأساسية في مساحة عمل واحدة أنيقة ومتجاوبة."
        },
        {
          "type": "paragraph",
          "html": "تتيح المنصة للمستخدمين تحرير ملفات PDF، ودمج المستندات وتقسيمها، وتحويل الصور وملفات DOCX إلى PDF، وإزالة خلفيات الصور، وإنشاء رموز QR ومسحها ضوئياً، وتصميم سير ذاتية احترافية — كل ذلك من خلال تطبيق ويب واحد."
        },
        {
          "type": "paragraph",
          "html": "صمّمتُ وطوّرتُ PDF Banao مع التركيز على البساطة والأداء وتجربة المستخدم السلسة باستخدام React وTypeScript وVite، مع نشر التطبيق على Vercel لسهولة الوصول إليه."
        },
        {
          "type": "heading",
          "text": "الميزات الرئيسية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">محرر PDF:</strong> تحرير ملفات PDF بأدوات النصوص والرسم والروابط وإدراج الصور.",
            "<strong class=\"text-foreground font-semibold\">ضغط PDF:</strong> تقليل حجم ملفات PDF لتسهيل التخزين والمشاركة.",
            "<strong class=\"text-foreground font-semibold\">تحويل الصور إلى PDF:</strong> تحويل الصور إلى مستندات PDF.",
            "<strong class=\"text-foreground font-semibold\">دمج PDF:</strong> تجميع عدة ملفات PDF في مستند واحد.",
            "<strong class=\"text-foreground font-semibold\">تقسيم PDF:</strong> استخراج صفحات محددة أو تقسيم ملفات PDF إلى ملفات منفصلة.",
            "<strong class=\"text-foreground font-semibold\">إزالة الخلفية:</strong> إزالة الخلفيات من الصور.",
            "<strong class=\"text-foreground font-semibold\">أدوات QR:</strong> إنشاء رموز QR ومسحها ضوئياً.",
            "<strong class=\"text-foreground font-semibold\">منشئ السيرة الذاتية:</strong> إنشاء سير ذاتية احترافية بواجهة سهلة الاستخدام.",
            "<strong class=\"text-foreground font-semibold\">تحويل DOCX إلى PDF:</strong> تحويل مستندات Word إلى صيغة PDF."
          ]
        },
        {
          "type": "heading",
          "text": "مساهماتي"
        },
        {
          "type": "list",
          "items": [
            "تصميم وتطوير تطبيق الويب PDF Banao بالكامل.",
            "بناء واجهة مستخدم متجاوبة باستخدام React وTailwind CSS.",
            "تنفيذ ميزات تحرير ملفات PDF وضغطها ودمجها وتقسيمها.",
            "تطوير وظائف تحويل الصور وملفات DOCX إلى PDF.",
            "دمج أداة إزالة الخلفية وأدوات رموز QR.",
            "بناء تجربة إنشاء السيرة الذاتية.",
            "تهيئة بناء الإنتاج والنشر على Vercel."
          ]
        },
        {
          "type": "heading",
          "text": "أبرز الجوانب التقنية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">واجهة أمامية حديثة:</strong> React مع TypeScript لتطبيق قابل للصيانة والتوسّع.",
            "<strong class=\"text-foreground font-semibold\">تطوير سريع:</strong> Vite لبناء تطويري وإنتاجي محسّن.",
            "<strong class=\"text-foreground font-semibold\">واجهة متجاوبة:</strong> Tailwind CSS لتخطيطات نظيفة عبر أجهزة سطح المكتب والأجهزة اللوحية والهواتف.",
            "<strong class=\"text-foreground font-semibold\">نظام الأيقونات:</strong> Lucide React لأيقونات متناسقة وخفيفة الوزن.",
            "<strong class=\"text-foreground font-semibold\">نشر الإنتاج:</strong> استضافة Vercel مع مخرجات بناء محسّنة."
          ]
        },
        {
          "type": "heading",
          "text": "التقنيات المستخدمة"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> React، TypeScript، Vite، Tailwind CSS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Icons/UI:</strong> lucide-react"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Build Tool:</strong> Vite"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Package Manager:</strong> npm"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Deployment:</strong> Vercel"
        }
      ],
      "meta": {
        "title": "PDF Banao | أشرف خان",
        "description": "استكشف PDF Banao، منصة أدوات PDF مبنية بـ React وTypeScript وVite: منصة سريعة وأنيقة وعصرية توفر أدوات أساسية لإدارة المستندات وتحريرها وتحويلها وتعزيز الإنتاجية.",
        "keywords": "PDF Banao, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/ar/projects/pdf-banao",
        "ogTitle": "PDF Banao | أشرف خان",
        "ogDescription": "استكشف PDF Banao، منصة أدوات PDF مبنية بـ React وTypeScript وVite: منصة سريعة وأنيقة وعصرية توفر أدوات أساسية لإدارة المستندات وتحريرها وتحويلها وتعزيز الإنتاجية.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/trainer-os.jpg?v=2",
        "ogImageAlt": "PDF Banao",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"أشرف خان\",\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\",\"أشرف خان\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/ar/projects/pdf-banao#webpage\",\"url\":\"https://ashrafkhan.live/ar/projects/pdf-banao\",\"name\":\"PDF Banao\",\"description\":\"استكشف PDF Banao، منصة أدوات PDF مبنية بـ React وTypeScript وVite: منصة سريعة وأنيقة وعصرية توفر أدوات أساسية لإدارة المستندات وتحريرها وتحويلها وتعزيز الإنتاجية.\",\"inLanguage\":\"ar\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/ar/projects/pdf-banao#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/ar/projects/pdf-banao#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/ar/projects/pdf-banao#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://ashrafkhan.live/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المشاريع\",\"item\":\"https://ashrafkhan.live/ar/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"PDF Banao\",\"item\":\"https://ashrafkhan.live/ar/projects/pdf-banao\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/ar/projects/pdf-banao#project\",\"name\":\"PDF Banao\",\"description\":\"منصة أدوات PDF مبنية بـ React وTypeScript وVite: منصة سريعة وأنيقة وعصرية توفر أدوات أساسية لإدارة المستندات وتحريرها وتحويلها وتعزيز الإنتاجية.\",\"url\":\"https://ashrafkhan.live/ar/projects/pdf-banao\",\"image\":\"https://ashrafkhan.live/assets/og/projects/trainer-os.jpg?v=2\",\"inLanguage\":\"ar\",\"keywords\":\"React, TypeScript, Vite, Tailwind CSS, Vercel\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"PDF Banao\",\"url\":\"https://pdf-banao-beta.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "click2play-game",
      "title": "Click2Play-Game",
      "shortDescription": "منصة استكشاف ألعاب ثابتة لا تتطلب تثبيتاً، بهوية بصرية مستوحاة من فن الأوريغامي، مع...",
      "fullDescription": "منصة استكشاف ألعاب ثابتة لا تتطلب تثبيتاً، بهوية بصرية مستوحاة من فن الأوريغامي، مع عناصر تفاعلية باللون الأزرق الكهربائي ولمسات فنية حمراء ومؤشرات تشغيل خضراء. مبنية بـ HTML وCSS وJavaScript الخالصة، لتوفّر تجربة لعب فورية عبر المتصفح دون تنزيلات أو تثبيت أو أدوات بناء أو أطر عمل أو خادم خلفي.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "عرض المشروع",
      "backLabel": "العودة للمشاريع",
      "chip": {
        "sectionLabel": "المسار المهني",
        "href": "/ar/career",
        "prefix": "بُني خلالها",
        "label": "Backend Developer Intern"
      },
      "techStackLabel": "التقنيات المستخدمة",
      "techIcons": [
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "TypeScript",
          "colorClass": "text-blue-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z\"></path>"
          }
        },
        {
          "name": "Vite",
          "colorClass": "text-purple-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Vercel",
          "colorClass": "text-neutral-800 dark:text-neutral-200",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"m12 1.608 12 20.784H0Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/Click2Play-Game",
      "sourceLabel": "الكود المصدري",
      "privateSourceLabel": null,
      "demoUrl": "https://click2play-game.vercel.app/",
      "demoLabel": "معاينة مباشرة",
      "cta": {
        "prompt": "تحتاج شيئاً مشابهاً؟",
        "linkLabel": "أخبرني عن مشروعك",
        "href": "/ar/contact?intent=project&project=click2play-game"
      },
      "screenshots": [
        {
          "src": "/assets/projects/cureway/1.webp?v=2",
          "alt": "Click2Play-Game: لقطة شاشة 1 من 3"
        },
        {
          "src": "/assets/projects/cureway/2.webp?v=2",
          "alt": "Click2Play-Game: لقطة شاشة 2 من 3"
        },
        {
          "src": "/assets/projects/cureway/3.webp?v=2",
          "alt": "Click2Play-Game: لقطة شاشة 3 من 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "نظرة عامة على المشروع"
        },
        {
          "type": "paragraph",
          "html": "Click2Play HUB هي منصة ثابتة لاكتشاف الألعاب صُمّمت لمساعدة المستخدمين على استكشاف ألعاب المتصفح وتشغيلها مباشرةً دون تنزيلات أو تثبيت. تضم مكتبة منتقاة من 173 لعبة مصنّفة حسب الأنواع والمنصات وحالة التوفر مع تشغيل خارجي مباشر."
        },
        {
          "type": "paragraph",
          "html": "بُنيت المنصة باستخدام HTML وCSS وJavaScript الخالصة، وتعتمد هوية بصرية هادئة مستوحاة من فن الأوريغامي مع عناصر تفاعلية باللون الأزرق الكهربائي ولمسات فنية حمراء ومؤشرات تشغيل خضراء. تعمل بالكامل داخل المتصفح دون خطوة بناء أو إطار عمل أو خادم خلفي أو اعتماديات إنتاجية."
        },
        {
          "type": "heading",
          "text": "الميزات الرئيسية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">اكتشاف الألعاب:</strong> استكشاف 173 لعبة منتقاة، تشمل جميع الألعاب الأصلية الـ 36 إلى جانب منافذ الويب والمحاكاة ومشاريع الهواة.",
            "<strong class=\"text-foreground font-semibold\">تشغيل مباشر للألعاب:</strong> يفتح زر التشغيل روابط الألعاب الموثّقة مباشرةً في تبويب متصفح جديد مع إبقاء Click2Play مفتوحاً.",
            "<strong class=\"text-foreground font-semibold\">معالجة الروابط غير المتوفرة:</strong> الألعاب التي لا تملك رابط تشغيل موثّقاً أو تتطلب ملفات أصلية تعرض حالة Link Pending معطّلة بدلاً من الروابط المعطّلة.",
            "<strong class=\"text-foreground font-semibold\">واجهات متعددة:</strong> الصفحة الرئيسية، والاستكشاف، والرائج، والتصنيفات، وحول المنصة عبر مسارات Hash منفصلة.",
            "<strong class=\"text-foreground font-semibold\">بحث وتصفية متقدمان:</strong> البحث عن الألعاب باستخدام فلاتر مدمجة للنوع والمنصة والتوفر والميزات.",
            "<strong class=\"text-foreground font-semibold\">خيارات الفرز:</strong> خمسة أنماط للفرز، وشارات تصفية قابلة للإزالة، وعدادات نتائج ديناميكية.",
            "<strong class=\"text-foreground font-semibold\">تخطيطات مرنة:</strong> التبديل بين عرض الشبكة وعرض القائمة.",
            "<strong class=\"text-foreground font-semibold\">البحث الشامل:</strong> اختصارات لوحة المفاتيح، ودعم زر Escape، والمسح السريع، وإدارة التركيز، وحالات عدم وجود نتائج.",
            "<strong class=\"text-foreground font-semibold\">قوائم الرائج:</strong> تصنيفات تحريرية للألعاب دون أرقام لاعبين أو إحصائيات نمو مفتعلة.",
            "<strong class=\"text-foreground font-semibold\">استكشاف التصنيفات:</strong> ثمانية تصنيفات رئيسية، وفئات إضافية قابلة للتوسيع، وأعداد ألعاب حقيقية، وروابط مفلترة مسبقاً.",
            "<strong class=\"text-foreground font-semibold\">تجربة متجاوبة:</strong> تنقّل مخصّص للهواتف، وفلاتر قابلة للطي، وحالات تركيز واضحة، ودعم تقليل الحركة.",
            "<strong class=\"text-foreground font-semibold\">الهوية البصرية:</strong> رسم أوريغامي لوحدة التحكم، وتفاصيل مطوية للتنقّل، وبطاقات ألعاب بارزة بالصور، وتخطيطات متجاوبة."
          ]
        },
        {
          "type": "heading",
          "text": "أبرز الجوانب التقنية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">بنية ثابتة:</strong> مبنية بـ HTML وCSS وJavaScript الخالصة دون إطار عمل أو عملية بناء.",
            "<strong class=\"text-foreground font-semibold\">التوجيه عبر Hash:</strong> واجهات منفصلة للرئيسية والاستكشاف والرائج والتصنيفات وحول المنصة عبر روابط URL Hash.",
            "<strong class=\"text-foreground font-semibold\">إدارة بيانات الألعاب:</strong> مجموعة منتقاة من 173 سجل لعبة ببيانات منظّمة للنوع والمنصة والتوفر والميزات.",
            "<strong class=\"text-foreground font-semibold\">تنقل خارجي آمن:</strong> تشغيل مباشر وآمن للألعاب باستخدام target=\"_blank\" وrel=\"noopener noreferrer\".",
            "<strong class=\"text-foreground font-semibold\">تصفية متقدمة:</strong> فلاتر مدمجة، وشارات قابلة للإزالة، وعدادات ديناميكية، وخمسة خيارات للفرز.",
            "<strong class=\"text-foreground font-semibold\">تجربة البحث:</strong> بحث شامل وفي صفحة الاستكشاف مع تفاعلات لوحة المفاتيح وحالات فراغ واضحة.",
            "<strong class=\"text-foreground font-semibold\">تصميم متجاوب:</strong> تخطيطات مرنة وتنقّل ملائم للهواتف عبر مختلف أحجام الشاشات.",
            "<strong class=\"text-foreground font-semibold\">إمكانية الوصول:</strong> عناصر دلالية، وتركيز لوحة مفاتيح واضح، ودعم لتفضيل تقليل الحركة."
          ]
        },
        {
          "type": "heading",
          "text": "التنفيذ التقني"
        },
        {
          "type": "list",
          "items": [
            "تطوير تجربة ثابتة لاكتشاف الألعاب باستخدام HTML وCSS وJavaScript الخالصة.",
            "تنظيم التطبيق في خمس واجهات موجّهة بالـ Hash: الرئيسية والاستكشاف والرائج والتصنيفات وحول المنصة.",
            "دمج 173 سجل لعبة منتقى مع الحفاظ على جميع الألعاب الأصلية الـ 36.",
            "تنفيذ إطلاق خارجي مباشر للألعاب دون إطارات iframe أو شاشات وسيطة.",
            "إضافة معالجة سلسة للروابط غير المتاحة عبر حالات Link Pending المعطّلة.",
            "تطوير البحث المتقدم والتصفية والفرز والتبديل بين عرض الشبكة والقائمة.",
            "بناء تنقّل متجاوب وفلاتر قابلة للطي وتفاعلات متاحة عبر لوحة المفاتيح.",
            "تصميم واجهة مستوحاة من الأوريغامي بألوان وخطوط ورسومات ومؤشرات تفاعلية متناسقة."
          ]
        },
        {
          "type": "heading",
          "text": "التحديات والحلول"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التحدي:</strong> توفير تجربة سلسة لإطلاق الألعاب دون استضافتها أو تضمينها داخل الموقع."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحل:</strong> تنفيذ تنقّل خارجي مباشر يفتح روابط الألعاب الموثّقة في تبويب متصفح منفصل مع بقاء Click2Play مفتوحاً."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النتيجة:</strong> يتمكّن المستخدمون من تشغيل الألعاب المدعومة مباشرةً دون تنزيلات أو تثبيت أو iframes."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التحدي:</strong> التعامل مع الألعاب التي تفتقر إلى روابط تشغيل موثّقة أو التي تتطلب ملفات أصلية."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحل:</strong> تقديم حالة Link Pending التي تعطّل أزرار التشغيل غير المتاحة بدلاً من عرض روابط معطّلة."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النتيجة:</strong> تجربة استكشاف أنظف مع توضيح حالة توفر كل لعبة."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التحدي:</strong> مساعدة المستخدمين على تصفح مجموعة كبيرة من الألعاب بكفاءة."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحل:</strong> الجمع بين البحث الشامل وفلاتر النوع والمنصة وخيارات التوفر وخمسة أنماط للفرز وعرض الشبكة/القائمة."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النتيجة:</strong> يستطيع المستخدمون اكتشاف الألعاب المناسبة عبر تجربة تصفح مرنة ومنظّمة."
        },
        {
          "type": "heading",
          "text": "التقنيات المستخدمة"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> HTML5، CSS3، Vanilla JavaScript"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Architecture:</strong> Static Website، Hash-Based Routing"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Design &amp; UI:</strong> Origami-Inspired Design System، Responsive Layouts، Custom CSS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Navigation &amp; Interaction:</strong> JavaScript، URL Hash Navigation، Keyboard Shortcuts"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Security:</strong> noopener noreferrer، Secure External Link Handling"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Runtime:</strong> Browser-Based، No Build Step، No Server-Side Runtime، No Production Dependencies"
        }
      ],
      "meta": {
        "title": "Click2Play-Game | أشرف خان",
        "description": "استكشف Click2Play-Game، منصة استكشاف ألعاب فورية عبر المتصفح لا تتطلب تثبيتاً، مبنية بـ HTML وCSS وJavaScript الخالصة.",
        "keywords": "Click2Play-Game, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/ar/projects/click2play-game",
        "ogTitle": "Click2Play-Game | أشرف خان",
        "ogDescription": "استكشف Click2Play-Game، منصة استكشاف ألعاب فورية عبر المتصفح لا تتطلب تثبيتاً، مبنية بـ HTML وCSS وJavaScript الخالصة.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/cureway.jpg?v=2",
        "ogImageAlt": "Click2Play-Game",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"أشرف خان\",\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\",\"أشرف خان\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/ar/projects/click2play-game#webpage\",\"url\":\"https://ashrafkhan.live/ar/projects/click2play-game\",\"name\":\"Click2Play-Game\",\"description\":\"استكشف Click2Play-Game، منصة استكشاف ألعاب فورية عبر المتصفح لا تتطلب تثبيتاً، مبنية بـ HTML وCSS وJavaScript الخالصة.\",\"inLanguage\":\"ar\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/ar/projects/click2play-game#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/ar/projects/click2play-game#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/ar/projects/click2play-game#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://ashrafkhan.live/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المشاريع\",\"item\":\"https://ashrafkhan.live/ar/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Click2Play-Game\",\"item\":\"https://ashrafkhan.live/ar/projects/click2play-game\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/ar/projects/click2play-game#project\",\"name\":\"Click2Play-Game\",\"description\":\"منصة استكشاف ألعاب ثابتة لا تتطلب تثبيتاً، بهوية بصرية مستوحاة من فن الأوريغامي، مع عناصر تفاعلية باللون الأزرق الكهربائي ولمسات فنية حمراء ومؤشرات تشغيل خضراء. مبنية بـ HTML وCSS وJavaScript الخالصة، لتوفّر تجربة لعب فورية عبر المتصفح دون تنزيلات أو تثبيت أو أدوات بناء أو أطر عمل أو خادم خلفي.\",\"url\":\"https://ashrafkhan.live/ar/projects/click2play-game\",\"image\":\"https://ashrafkhan.live/assets/og/projects/cureway.jpg?v=2\",\"inLanguage\":\"ar\",\"keywords\":\"React, TypeScript, Vite, Tailwind CSS, Vercel\",\"contributor\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"Click2Play-Game\",\"url\":\"https://click2play-game.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "pureharvest-farms",
      "title": "PureHarvest Farms",
      "shortDescription": "موقع حديث ومتجاوب بالكامل للأغذية العضوية مبني بـ React، مصمّم لعرض المنتجات الطازجة...",
      "fullDescription": "موقع حديث ومتجاوب بالكامل للأغذية العضوية مبني بـ React، مصمّم لعرض المنتجات الطازجة والطبيعية والمزروعة في المزارع. يتميّز بدليل منتجات تفاعلي، وتصفية حسب الفئات، وقسم تفصيلي عنّا، ومعرض صور جذاب، ومدونات معلوماتية حول الزراعة العضوية، وآراء العملاء، ونموذج تواصل سهل الاستخدام.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "عرض المشروع",
      "backLabel": "العودة للمشاريع",
      "chip": {
        "sectionLabel": "المسار المهني",
        "href": "/ar/career",
        "prefix": "بُني خلالها",
        "label": "Tap Academy"
      },
      "techStackLabel": "التقنيات المستخدمة",
      "techIcons": [
        {
          "name": "HTML5",
          "colorClass": "text-orange-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"></path>"
          }
        },
        {
          "name": "CSS3",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63\"></path>"
          }
        },
        {
          "name": "JavaScript",
          "colorClass": "text-yellow-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Swiper",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.692c4.586 0 8.308 3.722 8.308 8.308 0 4.586-3.722 8.308-8.308 8.308-4.586 0-8.308-3.722-8.308-8.308 0-4.586 3.722-8.308 8.308-8.308z\"></path>"
          }
        },
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/Pure-Harvest-Farms",
      "sourceLabel": "الكود المصدري",
      "privateSourceLabel": null,
      "demoUrl": "https://pure-harvest-farms.vercel.app/",
      "demoLabel": "معاينة مباشرة",
      "cta": {
        "prompt": "تحتاج شيئاً مشابهاً؟",
        "linkLabel": "أخبرني عن مشروعك",
        "href": "/ar/contact?intent=project&project=pureharvest-farms"
      },
      "screenshots": [
        {
          "src": "/assets/projects/devaura/1.webp?v=2",
          "alt": "PureHarvest Farms: لقطة شاشة 1 من 3"
        },
        {
          "src": "/assets/projects/devaura/2.webp?v=2",
          "alt": "PureHarvest Farms: لقطة شاشة 2 من 3"
        },
        {
          "src": "/assets/projects/devaura/3.webp?v=2",
          "alt": "PureHarvest Farms: لقطة شاشة 3 من 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "نظرة عامة على المشروع"
        },
        {
          "type": "paragraph",
          "html": "PureHarvest Farms هو موقع React متجاوب لعلامة أغذية عضوية، صُمّم لعرض المنتجات العضوية الطازجة والترويج للزراعة المستدامة. توفّر المنصة تجربة تصفح جذابة تشمل قوائم المنتجات، والتصفية حسب الفئات، وصفحة عنّا، ومعرض صور، ومدونات حول الزراعة العضوية، وآراء العملاء، ونموذج تواصل."
        },
        {
          "type": "paragraph",
          "html": "يركّز الموقع على واجهة نظيفة وسهلة الاستخدام، وتخطيطات متجاوبة، وأقسام تفاعلية لتقديم تجربة سلسة عبر أجهزة سطح المكتب والأجهزة اللوحية والهواتف."
        },
        {
          "type": "heading",
          "text": "الميزات الرئيسية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">تصفح المنتجات:</strong> استكشاف مجموعة من المنتجات الغذائية العضوية.",
            "<strong class=\"text-foreground font-semibold\">التصفية حسب الفئة:</strong> تصفح المنتجات وفق فئاتها.",
            "<strong class=\"text-foreground font-semibold\">من نحن:</strong> التعرّف على العلامة التجارية ومنهجها في الزراعة العضوية.",
            "<strong class=\"text-foreground font-semibold\">معرض الصور:</strong> عرض المنتجات العضوية والأنشطة الزراعية.",
            "<strong class=\"text-foreground font-semibold\">مدونات الزراعة العضوية:</strong> قراءة مقالات حول الزراعة العضوية والحياة الصحية.",
            "<strong class=\"text-foreground font-semibold\">آراء العملاء:</strong> عرض انطباعات العملاء وتجاربهم.",
            "<strong class=\"text-foreground font-semibold\">نموذج التواصل:</strong> إتاحة إرسال الاستفسارات للزوار.",
            "<strong class=\"text-foreground font-semibold\">واجهة متجاوبة:</strong> تخطيطات محسّنة لأجهزة سطح المكتب والأجهزة اللوحية والهواتف.",
            "<strong class=\"text-foreground font-semibold\">أقسام تفاعلية:</strong> شرائح عرض سلسة، وحركات، وعناصر بصرية جذابة."
          ]
        },
        {
          "type": "heading",
          "text": "التقنيات المستخدمة"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> React 18، React Router 6"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التنسيق:</strong> Sass، Tailwind CSS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الواجهة والحركات:</strong> Swiper، React Slick، AOS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">أدوات البناء:</strong> Create React App، npm"
        },
        {
          "type": "heading",
          "text": "المتطلبات"
        },
        {
          "type": "list",
          "items": [
            "Node.js 18 أو أحدث",
            "npm 9 أو أحدث"
          ]
        }
      ],
      "meta": {
        "title": "PureHarvest Farms | أشرف خان",
        "description": "اكتشف PureHarvest Farms، موقع حديث ومتجاوب بالكامل للأغذية العضوية مبني بـ React لعرض المنتجات الطازجة والطبيعية والمزروعة في المزارع.",
        "keywords": "PureHarvest Farms, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/ar/projects/pureharvest-farms",
        "ogTitle": "PureHarvest Farms | أشرف خان",
        "ogDescription": "اكتشف PureHarvest Farms، موقع حديث ومتجاوب بالكامل للأغذية العضوية مبني بـ React لعرض المنتجات الطازجة والطبيعية والمزروعة في المزارع.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/devaura.jpg?v=2",
        "ogImageAlt": "PureHarvest Farms",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"أشرف خان\",\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\",\"أشرف خان\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/ar/projects/pureharvest-farms#webpage\",\"url\":\"https://ashrafkhan.live/ar/projects/pureharvest-farms\",\"name\":\"PureHarvest Farms\",\"description\":\"اكتشف PureHarvest Farms، موقع حديث ومتجاوب بالكامل للأغذية العضوية مبني بـ React لعرض المنتجات الطازجة والطبيعية والمزروعة في المزارع.\",\"inLanguage\":\"ar\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/ar/projects/pureharvest-farms#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/ar/projects/pureharvest-farms#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/ar/projects/pureharvest-farms#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://ashrafkhan.live/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المشاريع\",\"item\":\"https://ashrafkhan.live/ar/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"PureHarvest Farms\",\"item\":\"https://ashrafkhan.live/ar/projects/pureharvest-farms\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/ar/projects/pureharvest-farms#project\",\"name\":\"PureHarvest Farms\",\"description\":\"موقع حديث ومتجاوب بالكامل للأغذية العضوية مبني بـ React، مصمّم لعرض المنتجات الطازجة والطبيعية والمزروعة في المزارع. يتميّز بدليل منتجات تفاعلي، وتصفية حسب الفئات، وقسم تفصيلي عنّا، ومعرض صور جذاب، ومدونات معلوماتية حول الزراعة العضوية، وآراء العملاء، ونموذج تواصل سهل الاستخدام.\",\"url\":\"https://ashrafkhan.live/ar/projects/pureharvest-farms\",\"image\":\"https://ashrafkhan.live/assets/og/projects/devaura.jpg?v=2\",\"inLanguage\":\"ar\",\"keywords\":\"HTML5, CSS3, JavaScript, Tailwind CSS, Swiper, React\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"PureHarvest Farms\",\"url\":\"https://pure-harvest-farms.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "my-portfolio",
      "title": "My Portfolio",
      "shortDescription": "موقعي الشخصي بالإنجليزية والعربية، بتخطيط RTL كامل وصفحات مولّدة مسبقاً، ونموذج تواصل...",
      "fullDescription": "موقعي الشخصي بالإنجليزية والعربية، بتخطيط RTL كامل وصفحات مولّدة مسبقاً، ونموذج تواصل عبر Postmark يحميه Turnstile، وصفحة للآراء والتوصيات، وصفحات لوكلاء الذكاء الاصطناعي.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "عرض المشروع",
      "backLabel": "العودة للمشاريع",
      "chip": {
        "sectionLabel": "المسار المهني",
        "href": "/ar/career",
        "prefix": "بُني لصالح",
        "label": "Tap Academy"
      },
      "techStackLabel": "التقنيات المستخدمة",
      "techIcons": [
        {
          "name": "Next.js",
          "colorClass": "text-neutral-800 dark:text-neutral-200",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z\"></path>"
          }
        },
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "TypeScript",
          "colorClass": "text-blue-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Framer Motion",
          "colorClass": "text-fuchsia-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "none",
            "stroke": "currentColor",
            "strokeWidth": "2",
            "strokeLinecap": "round",
            "strokeLinejoin": "round",
            "innerHtml": "<path d=\"M12 12l-8 -8v16l16 -16v16l-4 -4\"></path><path d=\"M20 12l-8 8l-4 -4\"></path>"
          }
        },
        {
          "name": "next-intl",
          "colorClass": "text-neutral-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "none",
            "stroke": "currentColor",
            "strokeWidth": "2",
            "strokeLinecap": "round",
            "strokeLinejoin": "round",
            "innerHtml": "<path d=\"M9 6.371c0 4.418 -2.239 6.629 -5 6.629\"></path><path d=\"M4 6.371h7\"></path><path d=\"M5 9c0 2.144 2.252 3.908 6 4\"></path><path d=\"M12 20l4 -9l4 9\"></path><path d=\"M19.1 18h-6.2\"></path><path d=\"M6.694 3l.793 .582\"></path>"
          }
        },
        {
          "name": "Lenis",
          "colorClass": "text-neutral-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "none",
            "stroke": "currentColor",
            "strokeWidth": "2",
            "strokeLinecap": "round",
            "strokeLinejoin": "round",
            "innerHtml": "<path d=\"M12 4l-8 4l8 4l8 -4l-8 -4\"></path><path d=\"M4 12l8 4l8 -4\"></path><path d=\"M4 16l8 4l8 -4\"></path>"
          }
        },
        {
          "name": "Sentry",
          "colorClass": "text-purple-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M13.91 2.505c-.873-1.448-2.972-1.448-3.844 0L6.904 7.92a15.478 15.478 0 0 1 8.53 12.811h-2.221A13.301 13.301 0 0 0 5.784 9.814l-2.926 5.06a7.65 7.65 0 0 1 4.435 5.848H2.194a.365.365 0 0 1-.298-.534l1.413-2.402a5.16 5.16 0 0 0-1.614-.913L.296 19.275a2.182 2.182 0 0 0 .812 2.999 2.24 2.24 0 0 0 1.086.288h6.983a9.322 9.322 0 0 0-3.845-8.318l1.11-1.922a11.47 11.47 0 0 1 4.95 10.24h5.915a17.242 17.242 0 0 0-7.885-15.28l2.244-3.845a.37.37 0 0 1 .504-.13c.255.14 9.75 16.708 9.928 16.9a.365.365 0 0 1-.327.543h-2.287c.029.612.029 1.223 0 1.831h2.297a2.206 2.206 0 0 0 1.922-3.31z\"></path>"
          }
        }
      ],
      "sourceUrl": null,
      "sourceLabel": null,
      "privateSourceLabel": "خاص",
      "demoUrl": "https://ashrafkhan.live",
      "demoLabel": "معاينة مباشرة",
      "cta": {
        "prompt": "تحتاج شيئاً مشابهاً؟",
        "linkLabel": "أخبرني عن مشروعك",
        "href": "/ar/contact?intent=project&project=my-portfolio"
      },
      "screenshots": [
        {
          "src": "/assets/projects/portfolio/1.webp?v=2",
          "alt": "My Portfolio: لقطة شاشة 1 من 2"
        },
        {
          "src": "/assets/projects/portfolio/2.webp?v=2",
          "alt": "My Portfolio: لقطة شاشة 2 من 2"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "نظرة عامة على المشروع"
        },
        {
          "type": "paragraph",
          "html": "هذا الموقع هو معرض أعمالي الشخصي: تطبيق ثنائي اللغة متعدد الصفحات يعرض مشاريعي ومسيرتي وشهاداتي والتوصيات التي تلقيتها لمسؤولي التوظيف والعملاء وأصحاب العمل الدوليين."
        },
        {
          "type": "paragraph",
          "html": "غالباً ما تُضحّي مواقع المطوّرين بالسرعة لأجل التعقيد البصري، أو تتخلى عن الشخصية سعياً للسرعة. يسعى هذا الموقع إلى الأمرين معاً، عبر حركات متعددة الطبقات لا تنتظر JavaScript لإظهار المحتوى، وتدويل كامل بالعربية والإنجليزية، ووضعين داكن وفاتح مبنيّين على رموز ألوان مشتركة، في قاعدة كود واحدة."
        },
        {
          "type": "paragraph",
          "html": "يشمل عملي فيه النسخة العربية بتخطيط من اليمين إلى اليسار بالكامل، ونموذج تواصل يُرسل الرسائل عبر Postmark ويحميه Cloudflare Turnstile، وصفحة الآراء والتوصيات، وطبقة لوكلاء الذكاء الاصطناعي (llms.txt ونسخة Markdown من كل صفحة وأدوات WebMCP)، وطريقة تحميل تُولَّد فيها كل صفحة مسبقاً فلا يُحجب أي محتوى خلف هيكل تحميل."
        },
        {
          "type": "heading",
          "text": "الميزات الرئيسية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">تجربة ثنائية اللغة</strong>: الإنجليزية في الجذر والعربية تحت /ar، مع تخطيط RTL كامل وخط عربي أصيل",
            "<strong class=\"text-foreground font-semibold\">الوضع الداكن والفاتح</strong>: تبديل السمة بانتقال مرئي ورموز ألوان مشتركة",
            "<strong class=\"text-foreground font-semibold\">دراسات حالة للمشاريع</strong>: دراسات MDX مع معارض صور وعروض حية وروابط إلى مراحل المسيرة والشهادات المرتبطة بها",
            "<strong class=\"text-foreground font-semibold\">المسيرة والإنجازات</strong>: خط زمني للأدوار والتعليم، وشهادات مع عروض تفصيلية",
            "<strong class=\"text-foreground font-semibold\">آراء وتوصيات</strong>: توصيات من عملاء ومرشدين وأساتذة، في صفحة خاصة بها وفي بطاقة على الصفحة الرئيسية تفتح كل توصية في نافذة حوار",
            "<strong class=\"text-foreground font-semibold\">نموذج تواصل</strong>: رسائل مُتحقَّق منها تُرسل عبر Postmark، مع حماية من الرسائل المزعجة، وزر لطلب السيرة الذاتية يعبّئ الرسالة مسبقاً، ورابط في كل دراسة حالة للاستفسار عن مشروع مشابه",
            "<strong class=\"text-foreground font-semibold\">قابل للقراءة آلياً</strong>: فهرس llms.txt، ونسخة Markdown من كل صفحة، وأدوات متصفح لوكلاء الذكاء الاصطناعي (WebMCP)"
          ]
        },
        {
          "type": "heading",
          "text": "أبرز الجوانب التقنية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">Next.js 16 App Router</strong>: كل صفحة مولّدة مسبقاً وقت البناء، مع مكونات خادم حيثما لا يحتاج المكوّن إلى المتصفح",
            "<strong class=\"text-foreground font-semibold\">بلا شاشات تحميل</strong>: تصل كل صفحة مولّدة مسبقاً دون هياكل تحميل، ولا يظهر شريط تقدّم رفيع إلا إذا استغرق الانتقال أكثر من 150 ملّي ثانية",
            "<strong class=\"text-foreground font-semibold\">التدويل</strong>: next-intl مع توجيه اللغات وبيانات وصفية مترجمة ورسائل تراعي صيغ الجمع وتبديل RTL تلقائي",
            "<strong class=\"text-foreground font-semibold\">محتوى مقروء دون JavaScript</strong>: حركات دخول الصفحات تُحرّك المحتوى فقط، ولا ينتظر أي نص تشغيل JavaScript ليظهر",
            "<strong class=\"text-foreground font-semibold\">JavaScript أخف على العميل</strong>: ميزات الحركة تُحمَّل في جزء منفصل خارج المسار الحرج، والمؤشر المخصص والتمرير السلس لا يُحمَّلان إلا على الأجهزة التي تستخدمهما",
            "<strong class=\"text-foreground font-semibold\">مصدر واحد للبيانات</strong>: صفحات Markdown وllms.txt والبيانات المنظمة وسنوات الخبرة كلها مولّدة من البيانات نفسها التي تعرضها الصفحات",
            "<strong class=\"text-foreground font-semibold\">SEO</strong>: بيانات وصفية لكل صفحة مع روابط hreflang، وبيانات منظمة، ومسارات تنقّل، وصورة مشاركة بمقاس 1200x630 لكل مشروع",
            "<strong class=\"text-foreground font-semibold\">إمكانية الوصول</strong>: رابط للانتقال مباشرة إلى المحتوى، ونوافذ حوار للتوصيات والشهادات تُبقي التركيز داخلها وتُغلق بـ Esc وتُعيد التركيز إلى العنصر الذي فتحها، ودعم إعداد تقليل الحركة في حركات دخول الصفحات والتمرير السلس والمؤشر ونموذج التواصل",
            "<strong class=\"text-foreground font-semibold\">الأمان والمراقبة</strong>: رؤوس أمان، وسياسة أمان محتوى (CSP) تُبلغ عن المخالفات دون أن تحظرها، وCloudflare Turnstile على نموذج التواصل، وتتبع الأخطاء بـ Sentry",
            "<strong class=\"text-foreground font-semibold\">فحوص الجودة</strong>: TypeScript صارم وESLint وPrettier، مع خطاف قبل كل commit على الملفات المُجهّزة"
          ]
        },
        {
          "type": "heading",
          "text": "مساهماتي"
        },
        {
          "type": "list",
          "items": [
            "أضفتُ النسخة العربية: /ar بتخطيط من اليمين إلى اليسار، وخط عربي، ودراسات حالة باللغتين، وروابط hreflang",
            "بنيتُ مسار التواصل: تحقق مشترك بين النموذج والخادم، وإرسال عبر Postmark، وCloudflare Turnstile، وحقل خفي لاصطياد الرسائل الآلية (honeypot)، وحد لعدد الطلبات، إضافة إلى مسارَي طلب السيرة الذاتية والاستفسار عن مشروع",
            "بنيتُ صفحة الآراء والتوصيات التي تعرض كل التوصيات مجمّعةً حسب العملاء والمرشدين والأساتذة، وبطاقة الصفحة الرئيسية التي تفتح كل توصية في نافذة حوار، ويمكن في النسخة العربية التبديل في كل توصية بين الترجمة العربية والنص الإنجليزي الأصلي",
            "بنيتُ طبقة لوكلاء الذكاء الاصطناعي: llms.txt، ونسخة Markdown من كل صفحة (عبر /api/md وعبر Accept: text/markdown)، وأدوات WebMCP في المتصفح",
            "أزلتُ هياكل التحميل من المسارات لتعرض كل صفحة مولّدة مسبقاً محتواها مباشرة، ووضعتُ مكان مؤشر التحميل العلوي شريط تقدّم واحداً لا يظهر إلا في الانتقالات البطيئة",
            "عملتُ على الأداء وSEO وإمكانية الوصول: JavaScript أخف على العميل، وبيانات منظمة وصور مشاركة، ونوافذ حوار تعمل بلوحة المفاتيح، ورابط للانتقال مباشرة إلى المحتوى",
            "صمّمتُ رموز الألوان للوضعين الفاتح والداكن في متغيرات CSS، والتبديل بين السمتين بانتقال مرئي، ومؤشراً مخصصاً يُظهر أسماء الأيقونات والشعارات والروابط المصوّرة التي لا يظهر اسمها على الشاشة"
          ]
        },
        {
          "type": "heading",
          "text": "التحديات والحلول"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التحدي:</strong> الجمع بين حركات غنية ودعم ثنائي اللغة كامل ووضعين داكن وفاتح دون أن ينتظر الزائر تحميل JavaScript."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحل:</strong> كل صفحة مولّدة مسبقاً بمكونات خادم، فيصل HTML كاملاً دون هياكل أو شاشات تحميل. تُضاف الحركات فوق محتوى موجود أصلاً، ولا يُحمَّل كود العميل الأثقل إلا في أجزاء منفصلة خارج المسار الحرج، أو على الأجهزة التي تستخدمه فقط."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النتيجة:</strong> موقع غني بصرياً وثنائي اللغة بالكامل، صفحاته مقروءة قبل تشغيل أي JavaScript."
        },
        {
          "type": "heading",
          "text": "التقنيات المستخدمة"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">Frontend:</strong> Next.js 16، React 19، TypeScript، Tailwind CSS 4، Framer Motion، Lenis"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">المحتوى:</strong> MDX، React Markdown، gray-matter، next-intl"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحالة:</strong> Zustand"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الخدمات:</strong> Postmark، Cloudflare Turnstile، Sentry، Vercel Analytics"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">البنية التحتية:</strong> Vercel"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الأدوات:</strong> Turbopack، ESLint، Prettier، Husky، lint-staged، pnpm"
        }
      ],
      "meta": {
        "title": "My Portfolio | أشرف خان",
        "description": "استكشف موقعي بالإنجليزية والعربية: تخطيط RTL، وصفحات مولّدة مسبقاً، ونموذج تواصل عبر Postmark مع Turnstile، وتوصيات، وllms.txt وWebMCP لوكلاء الذكاء الاصطناعي.",
        "keywords": "My Portfolio, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/ar/projects/my-portfolio",
        "ogTitle": "My Portfolio | أشرف خان",
        "ogDescription": "استكشف موقعي بالإنجليزية والعربية: تخطيط RTL، وصفحات مولّدة مسبقاً، ونموذج تواصل عبر Postmark مع Turnstile، وتوصيات، وllms.txt وWebMCP لوكلاء الذكاء الاصطناعي.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/my-portfolio.jpg",
        "ogImageAlt": "My Portfolio",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"أشرف خان\",\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\",\"أشرف خان\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/ar/projects/my-portfolio#webpage\",\"url\":\"https://ashrafkhan.live/ar/projects/my-portfolio\",\"name\":\"My Portfolio\",\"description\":\"استكشف موقعي بالإنجليزية والعربية: تخطيط RTL، وصفحات مولّدة مسبقاً، ونموذج تواصل عبر Postmark مع Turnstile، وتوصيات، وllms.txt وWebMCP لوكلاء الذكاء الاصطناعي.\",\"inLanguage\":\"ar\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/ar/projects/my-portfolio#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/ar/projects/my-portfolio#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/ar/projects/my-portfolio#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://ashrafkhan.live/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المشاريع\",\"item\":\"https://ashrafkhan.live/ar/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"My Portfolio\",\"item\":\"https://ashrafkhan.live/ar/projects/my-portfolio\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/ar/projects/my-portfolio#project\",\"name\":\"My Portfolio\",\"description\":\"موقعي الشخصي بالإنجليزية والعربية، بتخطيط RTL كامل وصفحات مولّدة مسبقاً، ونموذج تواصل عبر Postmark يحميه Turnstile، وصفحة للآراء والتوصيات، وصفحات لوكلاء الذكاء الاصطناعي.\",\"url\":\"https://ashrafkhan.live/ar/projects/my-portfolio\",\"image\":\"https://ashrafkhan.live/assets/og/projects/my-portfolio.jpg\",\"inLanguage\":\"ar\",\"keywords\":\"Next.js, React, TypeScript, Tailwind CSS, Framer Motion, next-intl, Lenis, Sentry\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"My Portfolio\",\"url\":\"https://ashrafkhan.live\"}}]}"
        ]
      }
    },
    {
      "slug": "github-analytics",
      "title": "GitHub-Analytics",
      "shortDescription": "محلل لشخصية المطورين وذكاء حسابات GitHub يحوّل بيانات الملف الشخصي والمستودعات ولغات...",
      "fullDescription": "محلل لشخصية المطورين وذكاء حسابات GitHub يحوّل بيانات الملف الشخصي والمستودعات ولغات البرمجة والنشاط العام على GitHub إلى تقرير تفاعلي للمطور، مع رؤى اختيارية من Google Gemini توفّر سياقاً إضافياً ومفصولة بوضوح عن الإحصاءات المقاسة.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "عرض المشروع",
      "backLabel": "العودة للمشاريع",
      "chip": {
        "sectionLabel": "الشهادات",
        "href": "/ar/achievements#ultimate-react-course",
        "prefix": "طُبِّقت فيه",
        "label": "دورة React الشاملة 2025"
      },
      "techStackLabel": "التقنيات المستخدمة",
      "techIcons": [
        {
          "name": "HTML5",
          "colorClass": "text-orange-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"></path>"
          }
        },
        {
          "name": "CSS3",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63\"></path>"
          }
        },
        {
          "name": "JavaScript",
          "colorClass": "text-yellow-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Swiper",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.692c4.586 0 8.308 3.722 8.308 8.308 0 4.586-3.722 8.308-8.308 8.308-4.586 0-8.308-3.722-8.308-8.308 0-4.586 3.722-8.308 8.308-8.308z\"></path>"
          }
        },
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "Gemini API",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/GitHub-Analytics",
      "sourceLabel": "الكود المصدري",
      "privateSourceLabel": null,
      "demoUrl": "https://github-analytics-liart.vercel.app/",
      "demoLabel": "معاينة مباشرة",
      "cta": {
        "prompt": "تحتاج شيئاً مشابهاً؟",
        "linkLabel": "أخبرني عن مشروعك",
        "href": "/ar/contact?intent=project&project=github-analytics"
      },
      "screenshots": [
        {
          "src": "/assets/projects/selectai/1.webp?v=2",
          "alt": "GitHub-Analytics: لقطة شاشة 1 من 3"
        },
        {
          "src": "/assets/projects/selectai/2.webp?v=2",
          "alt": "GitHub-Analytics: لقطة شاشة 2 من 3"
        },
        {
          "src": "/assets/projects/selectai/3.webp?v=2",
          "alt": "GitHub-Analytics: لقطة شاشة 3 من 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "نظرة عامة على المشروع"
        },
        {
          "type": "paragraph",
          "html": "GitHub-Analytics هو محلل لشخصية المطورين وذكاء حسابات GitHub يحوّل بيانات الملف الشخصي والمستودعات ولغات البرمجة والنشاط العام على GitHub إلى تقرير تفاعلي للمطور. قد يكون فهم عادات البرمجة وأنماط التعاون والمساهمات مفتوحة المصدر أمراً صعباً عندما تكون المعلومات موزعة على صفحات متعددة في GitHub."
        },
        {
          "type": "paragraph",
          "html": "تحل المنصة ذلك عبر جمع تحليلات المطور، وإحصاءات المساهمات، ومؤشرات المستودعات، ومقارنة الملفات الشخصية في مكان واحد. يمكن للمستخدمين استكشاف أي ملف شخصي عام على GitHub، ومقارنة مطوّرَين جنباً إلى جنب، واستعراض أنماط النشاط عبر رسوم بيانية تفاعلية وتقارير مفصّلة."
        },
        {
          "type": "paragraph",
          "html": "يضيف التكامل الاختياري مع Google Gemini منظورات مدعومة بالذكاء الاصطناعي تشمل ملخصات للمطورين وتعليقات خفيفة الظل ومقارنات محايدة، مع فصل التحليلات الذكية بوضوح عن إحصاءات GitHub المقاسة للحفاظ على الشفافية والتمييز بين البيانات الموثقة والرؤى المولّدة."
        },
        {
          "type": "heading",
          "text": "الميزات الرئيسية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">محلل ملف GitHub الشخصي</strong>: استكشاف ملفات المطورين العامة وإحصاءات المستودعات والمتابعين واللغات والنجوم والتفريعات وأحدث الأنشطة العامة.",
            "<strong class=\"text-foreground font-semibold\">متتبع نشاط GitHub</strong>: تتبّع إجمالي المساهمات (Commits) والمشكلات المنشأة (Issues) ومراجعات الكود وطلبات الدمج (Pull Requests) المدمجة بنجاح.",
            "<strong class=\"text-foreground font-semibold\">تحليلات تفاعلية</strong>: عرض المساهمات الشهرية والاتجاهات التراكمية للنشاط وتوزيع التعاون والنشاط على مستوى كل مستودع.",
            "<strong class=\"text-foreground font-semibold\">فلاتر زمنية متقدمة</strong>: تحليل النشاط عبر كل الوقت أو العام الحالي أو آخر 12 شهراً أو آخر 6 أشهر أو آخر 30 يوماً أو ضمن نطاق زمني مخصص.",
            "<strong class=\"text-foreground font-semibold\">مقارنة المطورين</strong>: مقارنة ملفَّي GitHub جنباً إلى جنب بما يشمل إحصاءات المستودعات ولغات البرمجة والنشاط العام دون إعلان فائز واحد.",
            "<strong class=\"text-foreground font-semibold\">رؤى مدعومة بالذكاء الاصطناعي</strong>: استخدام Google Gemini لتوليد ملخصات للمطورين وتعليقات لطيفة ورؤى مقارنة محايدة.",
            "<strong class=\"text-foreground font-semibold\">الجدول الزمني للنشاط الحديث</strong>: استكشاف طلبات الدمج المدمجة مؤخراً والمشكلات المنشأة ومراجعات الكود المقدّمة.",
            "<strong class=\"text-foreground font-semibold\">تحليلات المستودعات</strong>: تحديد المستودعات النشطة واستكشاف أنماط التطوير وعرض مقاييس المساهمة لكل مستودع.",
            "<strong class=\"text-foreground font-semibold\">أبرز مؤشرات المطور</strong>: اكتشاف أكثر مستودع نشاطاً وأكثر شهر نشاطاً ومتوسط حجم المساهمات الشهرية.",
            "<strong class=\"text-foreground font-semibold\">دعم السمات</strong>: التبديل السلس بين الوضع الفاتح والوضع الداكن.",
            "<strong class=\"text-foreground font-semibold\">واجهة متجاوبة</strong>: تخطيطات محسّنة لأجهزة سطح المكتب والهواتف المحمولة.",
            "<strong class=\"text-foreground font-semibold\">التصدير والمشاركة</strong>: طباعة تقارير المطورين وتنزيل صور مخططات لغات البرمجة.",
            "<strong class=\"text-foreground font-semibold\">سجل الملفات الشخصية</strong>: إعادة فتح الملفات الشخصية التي تم تحليلها مؤخراً بسرعة."
          ]
        },
        {
          "type": "heading",
          "text": "أبرز الجوانب التقنية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">تكامل واجهات GitHub API</strong>: الاعتماد على واجهتَي GitHub GraphQL وREST APIs لجلب بيانات الملف الشخصي والمستودعات واللغات والمساهمات العامة.",
            "<strong class=\"text-foreground font-semibold\">بنية Vanilla JavaScript</strong>: مبني بـ JavaScript متصفح معيارية وHTML وCSS دون الحاجة إلى أطر عمل للواجهة الأمامية.",
            "<strong class=\"text-foreground font-semibold\">خادم Node.js خلفي</strong>: استخدام وحدات HTTP الأصلية في Node.js لتشغيل خادم التطوير المحلي.",
            "<strong class=\"text-foreground font-semibold\">وظائف Vercel Serverless</strong>: تنفيذ أربع نقاط دخول إنتاجية للواجهة البرمجية (API) للنشر وتشغيل العمليات الخلفية.",
            "<strong class=\"text-foreground font-semibold\">تكامل Google Gemini</strong>: تقديم رؤى اختيارية مولّدة بالذكاء الاصطناعي مع التحقق المنظّم للاستجابة والتوافق مع Markdown.",
            "<strong class=\"text-foreground font-semibold\">تصور البيانات التفاعلي</strong>: عرض اتجاهات المساهمات ومقاييس التعاون ونشاط المستودعات عبر رسوم بيانية تفاعلية.",
            "<strong class=\"text-foreground font-semibold\">شفافية البيانات</strong>: الفصل الواضح بين إحصاءات GitHub العامة والتفسيرات المولّدة بالذكاء الاصطناعي وتوثيق حدود تغطية API.",
            "<strong class=\"text-foreground font-semibold\">دون اعتماديات تشغيل إضافية</strong>: استخدام قدرات المنصة الأصلية مباشرة دون حزم تشغيل خارجية."
          ]
        },
        {
          "type": "heading",
          "text": "مساهماتي"
        },
        {
          "type": "list",
          "items": [
            "تصميم وتطوير محلل شخصية المطورين وذكاء حسابات GitHub بالكامل.",
            "دمج واجهتَي GitHub GraphQL وREST APIs لجمع وتحليل بيانات المطورين العامة.",
            "بناء لوحات تحكم تفاعلية للمطورين تتضمن إحصاءات الملفات الشخصية ورؤى المستودعات ورسوم النشاط.",
            "تنفيذ ميزة مقارنة ملفات المطورين جنباً إلى جنب.",
            "تطوير تتبّع متقدم للنشاط مع فلاتر تواريخ قابلة للتخصيص.",
            "دمج Google Gemini لتقديم ملخصات ورؤى اختيارية مدعومة بالذكاء الاصطناعي.",
            "تصميم سمات فاتحة وداكنة متجاوبة مع مختلف أحجام الشاشات.",
            "تنفيذ تقارير قابلة للطباعة وتنزيل صور المخططات البيانية وسجل الملفات الأخيرة.",
            "بناء خادم Node.js المحلي وتهيئة نقاط نهاية Vercel Serverless API."
          ]
        },
        {
          "type": "heading",
          "text": "التحديات والحلول"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التحدي:</strong> توفّر منصة GitHub معلومات واسعة للمطورين موزّعة عبر الملفات الشخصية والمستودعات وسجل المساهمات، ما يصعّب فهم أنماط التطوير العامة وسلوك التعاون من صفحات منفردة."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحل:</strong> دمج واجهتَي GitHub GraphQL وREST APIs في منصة تحليلات موحّدة مزودة بتصورات تفاعلية ومقاييس نشاط منظمة ورؤى مستودعات ومقارنة بين الملفات الشخصية، مع إضافة تحليلات Gemini الاختيارية وفصلها عن الإحصاءات المقاسة."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النتيجة:</strong> منصة موحدة لذكاء المطورين تحوّل بيانات GitHub العامة إلى تقارير واضحة تساعد المستخدمين على استكشاف نشاط البرمجة ومساهمات المستودعات وأنماط التعاون وملفات المطورين."
        },
        {
          "type": "heading",
          "text": "التقنيات المستخدمة"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الواجهة الأمامية (Frontend):</strong> HTML5، CSS3، Vanilla JavaScript"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الخلفية (Backend):</strong> Node.js، Native HTTP Modules"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">واجهات البرمجة والبيانات (APIs &amp; Data):</strong> GitHub GraphQL API، GitHub REST API"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">تكامل الذكاء الاصطناعي (AI Integration):</strong> Google Gemini API"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النشر (Deployment):</strong> Vercel Serverless Functions"
        }
      ],
      "meta": {
        "title": "GitHub-Analytics | أشرف خان",
        "description": "تصفّح GitHub-Analytics، محلل ذكاء المطورين الذي يحوّل بيانات ملف GitHub والمستودعات واللغات والنشاط العام إلى تقرير تفاعلي مع رؤى اختيارية من Google Gemini.",
        "keywords": "GitHub-Analytics, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/ar/projects/github-analytics",
        "ogTitle": "GitHub-Analytics | أشرف خان",
        "ogDescription": "تصفّح GitHub-Analytics، محلل ذكاء المطورين الذي يحوّل بيانات ملف GitHub والمستودعات واللغات والنشاط العام إلى تقرير تفاعلي مع رؤى اختيارية من Google Gemini.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/select-ai.jpg",
        "ogImageAlt": "GitHub-Analytics",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"أشرف خان\",\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\",\"أشرف خان\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/ar/projects/github-analytics#webpage\",\"url\":\"https://ashrafkhan.live/ar/projects/github-analytics\",\"name\":\"GitHub-Analytics\",\"description\":\"تصفّح GitHub-Analytics، محلل ذكاء المطورين الذي يحوّل بيانات ملف GitHub والمستودعات واللغات والنشاط العام إلى تقرير تفاعلي مع رؤى اختيارية من Google Gemini.\",\"inLanguage\":\"ar\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/ar/projects/github-analytics#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/ar/projects/github-analytics#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/ar/projects/github-analytics#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://ashrafkhan.live/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المشاريع\",\"item\":\"https://ashrafkhan.live/ar/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"GitHub-Analytics\",\"item\":\"https://ashrafkhan.live/ar/projects/github-analytics\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/ar/projects/github-analytics#project\",\"name\":\"GitHub-Analytics\",\"description\":\"محلل لشخصية المطورين وذكاء حسابات GitHub يحوّل بيانات الملف الشخصي والمستودعات ولغات البرمجة والنشاط العام على GitHub إلى تقرير تفاعلي للمطور، مع رؤى اختيارية من Google Gemini توفّر سياقاً إضافياً ومفصولة بوضوح عن الإحصاءات المقاسة.\",\"url\":\"https://ashrafkhan.live/ar/projects/github-analytics\",\"image\":\"https://ashrafkhan.live/assets/og/projects/select-ai.jpg\",\"inLanguage\":\"ar\",\"keywords\":\"Next.js, React, TypeScript, Tailwind CSS, Radix UI, next-intl, Framer Motion\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"about\":{\"@type\":\"WebSite\",\"name\":\"GitHub-Analytics\",\"url\":\"https://github-analytics-liart.vercel.app/\"}}]}"
        ]
      }
    },
    {
      "slug": "staynest",
      "title": "StayNest",
      "shortDescription": "منصة حجز فنادق متكاملة بأسلوب Airbnb مبنية باستخدام Spring Boot وReact.js وMySQL...",
      "fullDescription": "منصة حجز فنادق متكاملة بأسلوب Airbnb مبنية باستخدام Spring Boot وReact.js وMySQL، تتيح للمستخدمين البحث عن الإقامات الفندقية وحجزها وإدارتها. تتضمن لوحات تحكم مخصصة للضيف والمضيف والمسؤول، ومصادقة آمنة، ومدفوعات إلكترونية عبر Stripe، وإدارة الفنادق والحجوزات، وقائمة المفضلة، وتخزين Redis المؤقت.",
      "featured": false,
      "featuredLabel": null,
      "hoverLabel": "عرض المشروع",
      "backLabel": "العودة للمشاريع",
      "chip": {
        "sectionLabel": "المسار المهني",
        "href": "/ar/career",
        "prefix": "بُني خلالها",
        "label": "Tap Academy"
      },
      "techStackLabel": "التقنيات المستخدمة",
      "techIcons": [
        {
          "name": "HTML5",
          "colorClass": "text-orange-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z\"></path>"
          }
        },
        {
          "name": "CSS3",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63\"></path>"
          }
        },
        {
          "name": "JavaScript",
          "colorClass": "text-yellow-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z\"></path>"
          }
        },
        {
          "name": "Tailwind CSS",
          "colorClass": "text-sky-400",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z\"></path>"
          }
        },
        {
          "name": "Swiper",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.692c4.586 0 8.308 3.722 8.308 8.308 0 4.586-3.722 8.308-8.308 8.308-4.586 0-8.308-3.722-8.308-8.308 0-4.586 3.722-8.308 8.308-8.308z\"></path>"
          }
        },
        {
          "name": "React",
          "colorClass": "text-cyan-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z\"></path>"
          }
        },
        {
          "name": "Gemini API",
          "colorClass": "text-blue-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z\"></path>"
          }
        },
        {
          "name": "Spring Boot",
          "colorClass": "text-green-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M20.205 16.392c-2.469 3.289-7.741 2.179-11.122 2.338 0 0-.599.034-1.201.133 0 0 .228-.097.519-.198 2.374-.821 3.496-.986 4.939-1.727 2.71-1.388 5.408-4.413 5.957-7.555-1.032 3.025-4.17 5.628-7.021 6.679-1.955.722-5.492 1.424-5.493 1.424a5.25 5.25 0 0 1-.143-.076c-2.405-1.17-2.475-6.38 1.894-8.059 1.916-.736 3.747-.332 5.818-.825 2.208-.525 4.766-2.18 5.805-4.344 1.165 3.458 2.565 8.866.053 12.209zm.042-13.666c-.456 1.158-1.452 2.04-2.182 2.548a10.67 10.67 0 0 0-6.065-1.908c-5.891 0-10.667 4.776-10.667 10.667 0 2.931 1.184 5.586 3.101 7.513l.325.313c.265.242.541.471.829.685 4.491 3.314 10.89 2.668 14.588-1.801 3.153-3.812 2.927-9.665 1.177-15.146l-.045-.143-.105-.314c-.09-.266-.27-.754-.476-1.269l-.117-.285c-.092.212-.226.47-.363.84z\"></path>"
          }
        },
        {
          "name": "Java 21",
          "colorClass": "text-red-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639\"></path>"
          }
        },
        {
          "name": "Spring Security",
          "colorClass": "text-emerald-500",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l7 3.11v4.71c0 4.52-2.98 8.83-7 9.93-4.02-1.1-7-5.41-7-9.93V6.29l7-3.11zm-1.41 11.41l5.3-5.3-1.42-1.41-3.88 3.88-1.88-1.88-1.41 1.41 3.29 3.3z\"></path>"
          }
        },
        {
          "name": "Maven",
          "colorClass": "text-red-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M19.342 3.133c-1.186.103-2.502.536-3.788 1.25-.412.23-.822.495-1.224.79-.678-.46-1.46-.757-2.297-.86a5.975 5.975 0 0 0-3.368.587c-.957.475-1.787 1.182-2.404 2.049-.618.867-1.005 1.874-1.12 2.917L3 20.867h2.76l1.77-8.772c.13-.646.464-1.236.952-1.682a3.31 3.31 0 0 1 1.832-.835c.666-.074 1.341.06 1.918.382a3.19 3.19 0 0 1 1.307 1.385l-.95 4.714h2.76l1.163-5.764a3.38 3.38 0 0 1 .99-1.76c.517-.478 1.174-.79 1.877-.893.704-.103 1.425.008 2.062.317L22 5.475a6.03 6.03 0 0 0-2.658-2.342z\"></path>"
          }
        },
        {
          "name": "JWT Authentication",
          "colorClass": "text-pink-600",
          "svg": {
            "viewBox": "0 0 24 24",
            "fill": "currentColor",
            "stroke": "currentColor",
            "strokeWidth": "0",
            "innerHtml": "<path d=\"M10.2 0v6.456L12 8.928l1.8-2.472V0zm3.6 6.456v3.072l2.904-.96L20.52 3.36l-2.928-2.136zm2.904 2.112l-1.8 2.496 2.928.936 6.144-1.992-1.128-3.432zM17.832 12l-2.928.936 1.8 2.496 6.144 1.992 1.128-3.432zm-1.128 3.432l-2.904-.96v3.072l3.792 5.232 2.928-2.136zM13.8 17.544L12 15.072l-1.8 2.472V24h3.6zm-3.6 0v-3.072l-2.904.96L3.48 20.64l2.928 2.136zm-2.904-2.112l1.8-2.496L6.168 12 .024 13.992l1.128 3.432zM6.168 12l2.928-.936-1.8-2.496-6.144-1.992-1.128 3.432zm1.128-3.432l2.904.96V6.456L6.408 1.224 3.48 3.36Z\"></path>"
          }
        }
      ],
      "sourceUrl": "https://github.com/ashrafkhanlive/StayNest-Fullstack-Projects",
      "sourceLabel": "الكود المصدري",
      "privateSourceLabel": null,
      "demoUrl": "https://stay-nest-fullstack-projects.vercel.app/",
      "demoLabel": "معاينة مباشرة",
      "cta": {
        "prompt": "تحتاج شيئاً مشابهاً؟",
        "linkLabel": "أخبرني عن مشروعك",
        "href": "/ar/contact?intent=project&project=staynest"
      },
      "screenshots": [
        {
          "src": "/assets/projects/staynest/1.webp?v=2",
          "alt": "StayNest: لقطة شاشة 1 من 3"
        },
        {
          "src": "/assets/projects/staynest/2.webp?v=2",
          "alt": "StayNest: لقطة شاشة 2 من 3"
        },
        {
          "src": "/assets/projects/staynest/3.webp?v=2",
          "alt": "StayNest: لقطة شاشة 3 من 3"
        }
      ],
      "proseBlocks": [
        {
          "type": "heading",
          "text": "نظرة عامة على المشروع"
        },
        {
          "type": "paragraph",
          "html": "StayNest هي منصة متكاملة لحجز الفنادق بأسلوب Airbnb صُممت لتبسيط تجربة اكتشاف الفنادق وحجزها وإدارتها. توفّر المنصة تجربة سلسة للضيوف والمضيفين والمسؤولين عبر لوحات تحكم مخصصة، ومصادقة آمنة، وإدارة للفنادق، ومدفوعات إلكترونية، وعمليات الحجز."
        },
        {
          "type": "paragraph",
          "html": "تتيح المنصة للضيوف تصفح الفنادق والبحث حسب الموقع واستكشاف التفاصيل ومعارض الصور وإدارة قوائم المفضلة وإتمام الحجز بأمان. كما يمكن للمضيفين إدارة الفنادق والغرف والحجوزات والإيرادات، بينما يشرف المسؤولون على نشاط المنصة والمستخدمين وعمليات الفنادق."
        },
        {
          "type": "paragraph",
          "html": "طوّرت StayNest كتطبيق متكامل باستخدام Next.js وReact وTypeScript وSpring Boot وJava 21 وPostgreSQL، مع دمج تقنيات واجهة أمامية حديثة مع واجهة برمجة تطبيقات REST آمنة في الخلفية."
        },
        {
          "type": "heading",
          "text": "الميزات الرئيسية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">المصادقة والصلاحيات</strong>: تسجيل المستخدمين وتسجيل الدخول واستعادة كلمة المرور ومصادقة JWT وتحكم بالصلاحيات حسب الدور للضيوف والمضيفين والمسؤولين.",
            "<strong class=\"text-foreground font-semibold\">اكتشاف الفنادق</strong>: تصفح الفنادق والبحث حسب الموقع وتصفية النتائج وفرز القوائم واستعراض تفاصيل الفنادق مع معارض الصور وتكامل خرائط Google.",
            "<strong class=\"text-foreground font-semibold\">إدارة الفنادق</strong>: تمكين المضيفين من إنشاء قوائم الفنادق وتحديثها وعرضها وحذفها وإدارة معلومات الغرف.",
            "<strong class=\"text-foreground font-semibold\">إدارة الحجوزات</strong>: إجراء حجوزات الفنادق وتأكيدها وعرض سجل الحجوزات ورحلات الضيوف وإدارة الحجوزات من جهة المضيف.",
            "<strong class=\"text-foreground font-semibold\">قائمة المفضلة</strong>: حفظ الفنادق المفضلة وإزالة العقارات المحفوظة والاحتفاظ بقائمة مفضلة دائمة.",
            "<strong class=\"text-foreground font-semibold\">المدفوعات الإلكترونية</strong>: تكامل مع Stripe لتجربة دفع آمنة مع معالجة مخصصة لحالات نجاح الدفع وفشله.",
            "<strong class=\"text-foreground font-semibold\">لوحة تحكم الضيف</strong>: إدارة الملف الشخصي والفنادق المحفوظة والرحلات القادمة والسابقة.",
            "<strong class=\"text-foreground font-semibold\">لوحة تحكم المضيف</strong>: إدارة الفنادق والغرف والحجوزات ومتابعة الإيرادات عبر تحليلات لوحة التحكم.",
            "<strong class=\"text-foreground font-semibold\">لوحة تحكم المسؤول</strong>: تحليلات المنصة وإدارة المستخدمين ومراقبة الفنادق."
          ]
        },
        {
          "type": "heading",
          "text": "أبرز الجوانب التقنية"
        },
        {
          "type": "list",
          "items": [
            "<strong class=\"text-foreground font-semibold\">البنية المتكاملة (Full-Stack Architecture)</strong>: تطوير واجهة أمامية حديثة باستخدام Next.js 15 وReact 19 وTypeScript متصلة بخلفية Spring Boot REST API.",
            "<strong class=\"text-foreground font-semibold\">المصادقة الآمنة</strong>: تنفيذ المصادقة القائمة على JWT باستخدام Spring Security والتخويل القائم على الأدوار لمختلف أنواع المستخدمين.",
            "<strong class=\"text-foreground font-semibold\">تطوير واجهات REST API</strong>: بناء منطق الخلفية باستخدام Spring Web وSpring Data JPA وJava 21.",
            "<strong class=\"text-foreground font-semibold\">إدارة قواعد البيانات</strong>: تصميم وإدارة البيانات العلائقية باستخدام PostgreSQL وHibernate/JPA.",
            "<strong class=\"text-foreground font-semibold\">تكامل الدفع الإلكتروني</strong>: دمج Stripe Java SDK وStripe JS لدعم الدفع ومعالجة نتائج المعاملات.",
            "<strong class=\"text-foreground font-semibold\">إدارة حالة الواجهة الأمامية</strong>: استخدام Zustand وTanStack Query لإدارة حالة التطبيق وبيانات الخادم بكفاءة.",
            "<strong class=\"text-foreground font-semibold\">التحقق من النماذج</strong>: تنفيذ التعامل مع النماذج والتحقق من المدخلات باستخدام React Hook Form وZod.",
            "<strong class=\"text-foreground font-semibold\">تطوير واجهة المستخدم</strong>: بناء واجهات متجاوبة باستخدام Tailwind CSS 4 وShadCN UI وRadix UI.",
            "<strong class=\"text-foreground font-semibold\">توثيق واجهة البرمجة</strong>: دمج SpringDoc OpenAPI (Swagger) لتوثيق واختبار واجهات REST API.",
            "<strong class=\"text-foreground font-semibold\">تجربة المستخدم</strong>: إضافة حركات Framer Motion وإشعارات React Hot Toast ورسوم Recharts لتحليلات لوحات التحكم."
          ]
        },
        {
          "type": "heading",
          "text": "مساهماتي"
        },
        {
          "type": "list",
          "items": [
            "تصميم وتطوير تطبيق حجز الفنادق المتكامل باستخدام Next.js وReact وTypeScript وSpring Boot وPostgreSQL.",
            "بناء واجهات ومسارات عمل مخصصة لكل من الضيوف والمضيفين والمسؤولين.",
            "تنفيذ ميزات اكتشاف الفنادق بما يشمل البحث والتصفية حسب الموقع والفرز وتفاصيل الفنادق ومعارض الصور.",
            "تطوير وظائف إدارة الفنادق والغرف للمضيفين.",
            "تنفيذ مسارات الحجز وإدارة التحفظات وسجل الحجوزات وتتبع رحلات الضيوف.",
            "دمج مصادقة JWT والتحكم في الوصول القائم على الأدوار عبر Spring Security.",
            "تنفيذ قوائم المفضلة الدائمة وإدارة الملف الشخصي للمستخدمين.",
            "دمج Stripe للمدفوعات الإلكترونية بما يشمل إتمام الدفع ومعالجة النتائج.",
            "تطوير لوحات تحكم متجاوبة مزودة بتحليلات وتصورات بيانية."
          ]
        },
        {
          "type": "heading",
          "text": "التحديات والحلول"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">التحدي:</strong> تطلّب بناء منصة حجز فنادق متعددة الأدوار تنسيق مسارات عمل مختلفة تشمل اكتشاف الفنادق والحجوزات وإدارة العقارات والإدارة العامة."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الحل:</strong> هيكلة التطبيق حول لوحات تحكم منفصلة للضيف والمضيف والمسؤول، مدعومة بالتخويل القائم على الأدوار وواجهات برمجة مخصصة، مع دمج PostgreSQL لإدارة البيانات وStripe لمعالجة المدفوعات."
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">النتيجة:</strong> تطوير منصة حجز فنادق متكاملة تجمع اكتشاف الفنادق والحجوزات والمدفوعات وإدارة العقارات والعمليات الإدارية في تطبيق واحد."
        },
        {
          "type": "heading",
          "text": "التقنيات المستخدمة"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الواجهة الأمامية (Frontend):</strong> Next.js 15، React 19، TypeScript، Tailwind CSS 4، ShadCN UI، Radix UI، Framer Motion، React Hook Form، Zod، Axios، Zustand، TanStack Query، React Hot Toast، Recharts، Google Maps API، Stripe JS"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">الخلفية (Backend):</strong> Java 21، Spring Boot 4، Spring Web، Spring Security، Spring Data JPA، Hibernate، JWT Authentication، ModelMapper، Lombok، SpringDoc OpenAPI (Swagger)، Stripe Java SDK"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">قاعدة البيانات (Database):</strong> PostgreSQL"
        },
        {
          "type": "paragraph",
          "html": "<strong class=\"text-foreground font-semibold\">أداة البناء (Build Tool):</strong> Maven"
        }
      ],
      "meta": {
        "title": "StayNest | أشرف خان",
        "description": "استكشف StayNest، منصة حجز فنادق متكاملة مبنية بـ Spring Boot وReact.js وMySQL مع لوحات تحكم للضيف والمضيف والمسؤول ومدفوعات Stripe وتخزين Redis المؤقت.",
        "keywords": "StayNest, ashraf khan, ashrafkhan, full-stack developer, java full stack developer, spring boot developer, react.js developer, next.js developer, typescript developer, mysql, postgresql, software engineer, web developer, frontend developer, backend developer, delhi, india",
        "canonical": "https://ashrafkhan.live/ar/projects/staynest",
        "ogTitle": "StayNest | أشرف خان",
        "ogDescription": "استكشف StayNest، منصة حجز فنادق متكاملة مبنية بـ Spring Boot وReact.js وMySQL مع لوحات تحكم للضيف والمضيف والمسؤول ومدفوعات Stripe وتخزين Redis المؤقت.",
        "ogImage": "https://ashrafkhan.live/assets/og/projects/nexus-social.jpg",
        "ogImageAlt": "StayNest",
        "ogType": "article",
        "headJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"ImageObject\",\"@id\":\"https://ashrafkhan.live/#primaryimage\",\"url\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"contentUrl\":\"https://ashrafkhan.live/assets/images/profile-ashraf.jpeg\",\"width\":1200,\"height\":1200,\"caption\":\"Ashraf Khan\"},{\"@type\":\"Person\",\"@id\":\"https://ashrafkhan.live/#person\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"أشرف خان\",\"ashrafkhan\",\"Ashraf Khan Portfolio\"],\"url\":\"https://ashrafkhan.live\",\"email\":\"ashrafkhan.connect@gmail.com\",\"image\":{\"@id\":\"https://ashrafkhan.live/#primaryimage\"},\"jobTitle\":\"Full-Stack Developer\",\"description\":\"Portfolio of Ashraf Khan, a Full-Stack Developer specializing in Java, Spring Boot, React.js, Next.js, and MySQL.\",\"disambiguatingDescription\":\"Full-stack software developer (Java, Spring Boot, React.js, Next.js) based in Delhi, India.\",\"knowsAbout\":[\"Java\",\"Spring Boot\",\"React.js\",\"Next.js\",\"TypeScript\",\"MySQL\",\"PostgreSQL\",\"Tailwind CSS\",\"REST APIs\"],\"knowsLanguage\":[\"English\",\"Hindi\"],\"worksFor\":{\"@type\":\"Organization\",\"name\":\"Tap Academy\"},\"alumniOf\":{\"@type\":\"CollegeOrUniversity\",\"name\":\"University of India\"},\"homeLocation\":{\"@type\":\"Place\",\"name\":\"Delhi, India\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"}},\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Delhi\",\"addressCountry\":\"IN\"},\"sameAs\":[\"https://www.linkedin.com/in/ashraf-khan-code\",\"https://github.com/ashrafkhanlive\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ashrafkhan.live/#website\",\"name\":\"Ashraf Khan\",\"alternateName\":[\"Ashraf Khan Portfolio\",\"ashrafkhan\",\"أشرف خان\"],\"url\":\"https://ashrafkhan.live\",\"inLanguage\":[\"en\",\"ar\"],\"publisher\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ],
        "mainJsonLd": [
          "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebPage\",\"@id\":\"https://ashrafkhan.live/ar/projects/staynest#webpage\",\"url\":\"https://ashrafkhan.live/ar/projects/staynest\",\"name\":\"StayNest\",\"description\":\"استكشف StayNest، منصة حجز فنادق متكاملة مبنية بـ Spring Boot وReact.js وMySQL مع لوحات تحكم للضيف والمضيف والمسؤول ومدفوعات Stripe وتخزين Redis المؤقت.\",\"inLanguage\":\"ar\",\"isPartOf\":{\"@id\":\"https://ashrafkhan.live/#website\"},\"breadcrumb\":{\"@id\":\"https://ashrafkhan.live/ar/projects/staynest#breadcrumb\"},\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"},\"mainEntity\":{\"@id\":\"https://ashrafkhan.live/ar/projects/staynest#project\"}},{\"@type\":\"BreadcrumbList\",\"@id\":\"https://ashrafkhan.live/ar/projects/staynest#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"الرئيسية\",\"item\":\"https://ashrafkhan.live/ar\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"المشاريع\",\"item\":\"https://ashrafkhan.live/ar/projects\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"StayNest\",\"item\":\"https://ashrafkhan.live/ar/projects/staynest\"}]},{\"@type\":\"CreativeWork\",\"@id\":\"https://ashrafkhan.live/ar/projects/staynest#project\",\"name\":\"StayNest\",\"description\":\"منصة حجز فنادق متكاملة بأسلوب Airbnb مبنية باستخدام Spring Boot وReact.js وMySQL، تتيح للمستخدمين البحث عن الإقامات الفندقية وحجزها وإدارتها. تتضمن لوحات تحكم مخصصة للضيف والمضيف والمسؤول، ومصادقة آمنة، ومدفوعات إلكترونية عبر Stripe، وإدارة الفنادق والحجوزات، وقائمة المفضلة، وتخزين Redis المؤقت.\",\"url\":\"https://ashrafkhan.live/ar/projects/staynest\",\"image\":\"https://ashrafkhan.live/assets/og/projects/nexus-social.jpg\",\"inLanguage\":\"ar\",\"keywords\":\"Next.js, React, TypeScript, Spring Boot, Java, PostgreSQL, Stripe\",\"author\":{\"@id\":\"https://ashrafkhan.live/#person\"}}]}"
        ]
      }
    }
  ]
};

export function getProjectBySlug(locale: Locale, slug: string): ProjectItem | undefined {
  return PROJECTS_DATA[locale].find((p) => p.slug === slug);
}
