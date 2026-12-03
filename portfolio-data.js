/* =====================================================================
   PORTFOLIO DATA  -  edit THIS file to update your Projects and Tech Stack.
   (Home page cards + project.html detail page both read from here.)
   ===================================================================== */

/* ---------- TECH STACK ----------
   Add or remove items inside "items". Each item = name + logo (inline SVG).
   You can add another group by copying a { title, items } block. */
window.TECH_GROUPS = [
  {
    title: "Programming Languages & Web Technologies",
    items: ["HTML", "CSS", "JavaScript", "Java", "VB.NET", "C++", "XML", "SQL", "PHP"]
  },
  {
    title: "Frameworks & Development Tools",
    items: ["Java Swing", "Android Studio"]
  },
  {
    title: "Servers & Databases",
    items: ["XAMPP", "MySQL", "MariaDB", "SQLite", "Microsoft Access"]
  }
];

/* Logos used by the Tech Stack tab AND the "Technologies Used" chips on project pages. */
window.TECH_ICONS = {
    "Microsoft Access": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><rect x="44" y="30" width="72" height="68" fill="#8E1B2E"/><ellipse cx="80" cy="98" rx="36" ry="14" fill="#8E1B2E"/><rect x="44" y="30" width="72" height="46" fill="#B02A40"/><ellipse cx="80" cy="76" rx="36" ry="14" fill="#B02A40"/><rect x="44" y="30" width="72" height="24" fill="#D04058"/><ellipse cx="80" cy="54" rx="36" ry="14" fill="#D04058"/><ellipse cx="80" cy="30" rx="36" ry="14" fill="#EB6B80"/><rect x="8" y="42" width="62" height="68" rx="8" fill="#A4262C"/><path d="M23 96L39 56l16 40M28 84h22" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  "SQLite": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><defs><linearGradient id="sqlt1" x1="-15.615" x2="-6.741" y1="-9.108" y2="-9.108" gradientTransform="rotate(90 -90.486 64.634) scale(9.2712)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#95d7f4"/><stop offset=".92" stop-color="#0f7fcc"/><stop offset="1" stop-color="#0f7fcc"/></linearGradient></defs><path fill="#0b7fcc" d="M69.5 99.176c-.059-.73-.094-1.2-.094-1.2S67.2 83.087 64.57 78.642c-.414-.707.043-3.594 1.207-7.88c.68 1.169 3.54 6.192 4.118 7.81c.648 1.824.78 2.347.78 2.347s-1.57-8.082-4.144-12.797a162.286 162.286 0 0 1 2.004-6.265c.973 1.71 3.313 5.859 3.828 7.3c.102.293.192.543.27.774c.023-.137.05-.274.074-.414c-.59-2.504-1.75-6.86-3.336-10.082c3.52-18.328 15.531-42.824 27.84-53.754H16.9c-5.387 0-9.789 4.406-9.789 9.789v88.57c0 5.383 4.406 9.789 9.79 9.789h52.897a118.657 118.657 0 0 1-.297-14.652"/><path fill="url(#sqlt1)" d="M65.777 70.762c.68 1.168 3.54 6.188 4.117 7.809c.649 1.824.781 2.347.781 2.347s-1.57-8.082-4.144-12.797a164.535 164.535 0 0 1 2.004-6.27c.887 1.567 2.922 5.169 3.652 6.872l.082-.961c-.648-2.496-1.633-5.766-2.898-8.328c3.242-16.871 13.68-38.97 24.926-50.898H16.899a6.94 6.94 0 0 0-6.934 6.933v82.11c17.527-6.731 38.664-12.88 56.855-12.614c-.672-2.605-1.441-4.96-2.25-6.324c-.414-.707.043-3.597 1.207-7.879"/><path fill="#5aa9d6" d="M115.95 2.781c-5.5-4.906-12.164-2.933-18.734 2.899a44.347 44.347 0 0 0-2.914 2.859c-11.25 11.926-21.684 34.023-24.926 50.895c1.262 2.563 2.25 5.832 2.894 8.328c.168.64.32 1.242.442 1.754c.285 1.207.437 1.996.437 1.996s-.101-.383-.515-1.582c-.078-.23-.168-.484-.27-.773a7.683 7.683 0 0 0-.172-.434c-.734-1.703-2.765-5.305-3.656-6.867c-.762 2.25-1.437 4.36-2.004 6.265c2.578 4.715 4.149 12.797 4.149 12.797s-.137-.523-.782-2.347c-.578-1.621-3.441-6.64-4.117-7.809c-1.164 4.281-1.625 7.172-1.207 7.88c.809 1.362 1.574 3.722 2.25 6.323c1.524 5.867 2.586 13.012 2.586 13.012s.031.469.094 1.2a118.653 118.653 0 0 0 .297 14.651c.504 6.11 1.453 11.363 2.664 14.172l.828-.449c-1.781-5.535-2.504-12.793-2.188-21.156c.48-12.793 3.422-28.215 8.856-44.289c9.191-24.27 21.938-43.738 33.602-53.035c-10.633 9.602-25.023 40.684-29.332 52.195c-4.82 12.891-8.238 24.984-10.301 36.574c3.55-10.863 15.047-15.53 15.047-15.53s5.637-6.958 12.227-16.888c-3.95.903-10.43 2.442-12.598 3.352c-3.2 1.344-4.067 1.8-4.067 1.8s10.371-6.312 19.27-9.171c12.234-19.27 25.562-46.648 12.141-58.621"/></svg>',
  "Android Studio": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><rect width="128" height="128" rx="26" fill="#fff"/><path d="M70 82a22 22 0 0 1 44 0z" fill="#3DDC84"/><path d="M84 54l-5-8M100 54l5-8" stroke="#3DDC84" stroke-width="3.500" stroke-linecap="round"/><path d="M64 34L36 104M64 34l28 70" stroke="#4285F4" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M30 68q24 26 52 14" stroke="#4285F4" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="64" cy="30" r="11" fill="#073042"/><circle cx="64" cy="30" r="5" fill="#fff"/></svg>',  "HTML": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><path fill="#E44D26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z"/><path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z"/><path fill="#EBEBEB" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z"/><path fill="#fff" d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z"/></svg>',
  "CSS": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><path fill="#1572B6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z"/><path fill="#33A9DC" d="M64.001 117.062l36.559-10.136 8.601-96.354h-45.16v106.49z"/><path fill="#fff" d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114h-30.95V51.429z"/><path fill="#EBEBEB" d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018v-14.39z"/><path fill="#fff" d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881H81.127z"/><path fill="#EBEBEB" d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711h34.646zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711h16.447z"/></svg>',
  "JavaScript": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><path fill="#F0DB4F" d="M1.408 1.408h125.184v125.185H1.408z"/><path fill="#323330" d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581zM69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237z"/></svg>',
  "Java": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><path fill="#0074BD" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z"/><path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z"/><path fill="#0074BD" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z"/><path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z"/><path fill="#0074BD" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z"/></svg>',
  "VB.NET": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><path d="M128 63.121a63.121 63.121 0 01-63.121 63.122A63.121 63.121 0 011.757 63.121 63.121 63.121 0 0164.879 0 63.121 63.121 0 01128 63.121z" fill="#004e8c"/><path d="M21.127 17.753a63.121 63.121 0 1089.12 89.12z" opacity=".1" fill="#fff"/><path d="M61.17 38.168L47.125 77.619a21.698 21.698 0 00-1.104 4.498h-.138a23.414 23.414 0 00-1.006-4.398L31.068 38.268H24.58l18.03 49.709h6.488l18.326-49.71-6.254-.099zm13.414.1v49.709h14.44a17.043 17.043 0 0011.538-3.946 13 13 0 004.577-10.336 11.677 11.677 0 00-3.018-8.345 12.644 12.644 0 00-8.049-3.787v-.137a12.348 12.348 0 006.313-4.44 12.092 12.092 0 002.347-7.338 10.198 10.198 0 00-3.787-8.224 15.465 15.465 0 00-10.218-3.156H74.584zm12.525 5.187c6.352 0 9.528 2.414 9.528 7.24a8.028 8.028 0 01-2.742 6.508 11.322 11.322 0 01-7.477 2.367h-5.916V43.514l6.607-.059zM80.502 64.8l6.607.02c7.996 0 11.993 2.931 11.993 8.796a8.304 8.304 0 01-2.82 6.649 11.835 11.835 0 01-7.891 2.425h-7.889V64.8z" fill="#fff"/></svg>',
  "C++": '<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"> <path fill="#00599c" d="M118.766 95.82c.89-1.543 1.441-3.28 1.441-4.843V36.78c0-1.558-.55-3.297-1.441-4.84l-55.32 31.94Zm0 0"/> <path fill="#004482" d="m68.36 126.586 46.933-27.094c1.352-.781 2.582-2.129 3.473-3.672l-55.32-31.94L8.12 95.82c.89 1.543 2.121 2.89 3.473 3.672l46.933 27.094c2.703 1.562 7.13 1.562 9.832 0Zm0 0"/> <path fill="#659ad2" d="M118.766 31.941c-.891-1.546-2.121-2.894-3.473-3.671L68.359 1.172c-2.703-1.563-7.129-1.563-9.832 0L11.594 28.27C8.89 29.828 6.68 33.66 6.68 36.78v54.196c0 1.562.55 3.3 1.441 4.843L63.445 63.88Zm0 0"/> <path fill="#fff" d="M63.445 26.035c-20.867 0-37.843 16.977-37.843 37.844s16.976 37.844 37.843 37.844c13.465 0 26.024-7.247 32.77-18.91L79.84 73.335c-3.38 5.84-9.66 9.465-16.395 9.465-10.433 0-18.922-8.488-18.922-18.922 0-10.434 8.49-18.922 18.922-18.922 6.73 0 13.017 3.629 16.39 9.465l16.38-9.477c-6.75-11.664-19.305-18.91-32.77-18.91zM92.88 57.57v4.207h-4.207v4.203h4.207v4.207h4.203V65.98h4.203v-4.203h-4.203V57.57H92.88zm15.766 0v4.207h-4.204v4.203h4.204v4.207h4.207V65.98h4.203v-4.203h-4.203V57.57h-4.207z"/></svg>',
  "XML": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><rect x="10" y="10" width="108" height="108" rx="22" fill="#171717" stroke="#f0873a" stroke-width="5"/><path d="M50 42L26 64l24 22M78 42l24 22-24 22M70 38L58 90" stroke="#f0873a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  "SQL": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><defs><linearGradient id="sqlg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a4c"/><stop offset="1" stop-color="#fd5004"/></linearGradient></defs><ellipse cx="64" cy="26" rx="42" ry="14" fill="url(#sqlg)"/><path d="M22 26v24c0 7.7 18.8 14 42 14s42-6.3 42-14V26c0 7.7-18.8 14-42 14S22 33.700 22 26z" fill="#fd5004"/><path d="M22 54v24c0 7.7 18.8 14 42 14s42-6.3 42-14V54c0 7.7-18.8 14-42 14S22 61.700 22 54z" fill="#d94000"/><path d="M22 82v20c0 7.7 18.8 14 42 14s42-6.300 42-14V82c0 7.700-18.800 14-42 14S22 89.700 22 82z" fill="#a93000"/><text x="64" y="76" text-anchor="middle" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="22" fill="#fff">SQL</text></svg>',
  "PHP": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><path fill="url(#a)" d="M0 64c0 18.593 28.654 33.667 64 33.667 35.346 0 64-15.074 64-33.667 0-18.593-28.655-33.667-64-33.667C28.654 30.333 0 45.407 0 64Z"/><path fill="#777bb3" d="M64 95.167c33.965 0 61.5-13.955 61.5-31.167 0-17.214-27.535-31.167-61.5-31.167S2.5 46.786 2.5 64c0 17.212 27.535 31.167 61.5 31.167Z"/><path d="M34.772 67.864c2.793 0 4.877-.515 6.196-1.53 1.306-1.006 2.207-2.747 2.68-5.175.44-2.27.272-3.854-.5-4.71-.788-.874-2.493-1.317-5.067-1.317h-4.464l-2.473 12.732zM20.173 83.547a.694.694 0 0 1-.68-.828l6.557-33.738a.695.695 0 0 1 .68-.561h14.134c4.442 0 7.748 1.206 9.827 3.585 2.088 2.39 2.734 5.734 1.917 9.935-.333 1.711-.905 3.3-1.7 4.724a15.818 15.818 0 0 1-3.128 3.92c-1.531 1.432-3.264 2.472-5.147 3.083-1.852.604-4.232.91-7.07.91h-5.724l-1.634 8.408a.695.695 0 0 1-.682.562z"/><path fill="#fff" d="M34.19 55.826h3.891c3.107 0 4.186.682 4.553 1.089.607.674.723 2.097.331 4.112-.439 2.257-1.253 3.858-2.42 4.756-1.194.92-3.138 1.386-5.773 1.386h-2.786l2.205-11.342zm6.674-8.1H26.731a1.39 1.39 0 0 0-1.364 1.123L18.81 82.588a1.39 1.39 0 0 0 1.363 1.653h7.35a1.39 1.39 0 0 0 1.363-1.124l1.525-7.846h5.151c2.912 0 5.364-.318 7.287-.944 1.977-.642 3.796-1.731 5.406-3.237a16.522 16.522 0 0 0 3.259-4.087c.831-1.487 1.429-3.147 1.775-4.931.86-4.423.161-7.964-2.076-10.524-2.216-2.537-5.698-3.823-10.349-3.823zM30.301 68.557h4.471c2.963 0 5.17-.557 6.62-1.675 1.451-1.116 2.428-2.98 2.938-5.591.485-2.508.264-4.277-.665-5.308-.931-1.03-2.791-1.546-5.584-1.546h-5.036l-2.743 14.12m10.563-19.445c4.252 0 7.353 1.117 9.303 3.348 1.95 2.232 2.536 5.347 1.76 9.346-.322 1.648-.863 3.154-1.625 4.518-.764 1.366-1.76 2.614-2.991 3.747-1.468 1.373-3.097 2.352-4.892 2.935-1.794.584-4.08.875-6.857.875h-6.296l-1.743 8.97h-7.35l6.558-33.739h14.133"/><path d="M69.459 74.577a.694.694 0 0 1-.682-.827l2.9-14.928c.277-1.42.209-2.438-.19-2.87-.245-.263-.979-.704-3.15-.704h-5.256l-3.646 18.768a.695.695 0 0 1-.683.56h-7.29a.695.695 0 0 1-.683-.826l6.558-33.739a.695.695 0 0 1 .682-.561h7.29a.695.695 0 0 1 .683.826L64.41 48.42h5.653c4.307 0 7.227.758 8.928 2.321 1.733 1.593 2.275 4.14 1.608 7.573l-3.051 15.702a.695.695 0 0 1-.682.56h-7.407z"/><path fill="#fff" d="M65.31 38.755h-7.291a1.39 1.39 0 0 0-1.364 1.124l-6.557 33.738a1.39 1.39 0 0 0 1.363 1.654h7.291a1.39 1.39 0 0 0 1.364-1.124l3.537-18.205h4.682c2.168 0 2.624.463 2.641.484.132.14.305.795.019 2.264l-2.9 14.927a1.39 1.39 0 0 0 1.364 1.654h7.408a1.39 1.39 0 0 0 1.363-1.124l3.051-15.7c.715-3.686.103-6.45-1.82-8.217-1.836-1.686-4.91-2.505-9.398-2.505h-4.81l1.421-7.315a1.39 1.39 0 0 0-1.364-1.655zm0 1.39-1.743 8.968h6.496c4.087 0 6.907.714 8.457 2.14 1.553 1.426 2.017 3.735 1.398 6.93l-3.052 15.699h-7.407l2.901-14.928c.33-1.698.208-2.856-.365-3.474-.573-.617-1.793-.926-3.658-.926h-5.829l-3.756 19.327H51.46l6.558-33.739h7.292z"/><path d="M92.136 67.864c2.793 0 4.878-.515 6.198-1.53 1.304-1.006 2.206-2.747 2.679-5.175.44-2.27.273-3.854-.5-4.71-.788-.874-2.493-1.317-5.067-1.317h-4.463l-2.475 12.732zM77.54 83.547a.694.694 0 0 1-.682-.828l6.557-33.738a.695.695 0 0 1 .682-.561H98.23c4.442 0 7.748 1.206 9.826 3.585 2.089 2.39 2.734 5.734 1.917 9.935a15.878 15.878 0 0 1-1.699 4.724 15.838 15.838 0 0 1-3.128 3.92c-1.53 1.432-3.265 2.472-5.147 3.083-1.852.604-4.232.91-7.071.91h-5.723l-1.633 8.408a.695.695 0 0 1-.683.562z"/><path fill="#fff" d="M91.555 55.826h3.891c3.107 0 4.186.682 4.552 1.089.61.674.724 2.097.333 4.112-.44 2.257-1.254 3.858-2.421 4.756-1.195.92-3.139 1.386-5.773 1.386h-2.786l2.204-11.342zm6.674-8.1H84.096a1.39 1.39 0 0 0-1.363 1.123l-6.558 33.739a1.39 1.39 0 0 0 1.364 1.653h7.35a1.39 1.39 0 0 0 1.363-1.124l1.525-7.846h5.15c2.911 0 5.364-.318 7.286-.944 1.978-.642 3.797-1.731 5.408-3.238a16.52 16.52 0 0 0 3.258-4.086c.832-1.487 1.428-3.147 1.775-4.931.86-4.423.162-7.964-2.076-10.524-2.216-2.537-5.697-3.823-10.35-3.823zM87.666 68.557h4.47c2.964 0 5.17-.557 6.622-1.675 1.45-1.116 2.428-2.98 2.936-5.591.487-2.508.266-4.277-.665-5.308-.93-1.03-2.791-1.546-5.583-1.546h-5.035Zm10.563-19.445c4.251 0 7.354 1.117 9.303 3.348 1.95 2.232 2.537 5.347 1.759 9.346-.32 1.648-.862 3.154-1.624 4.518-.763 1.366-1.76 2.614-2.992 3.747-1.467 1.373-3.097 2.352-4.892 2.935-1.793.584-4.078.875-6.856.875h-6.295l-1.745 8.97h-7.35l6.558-33.739h14.133"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(84.04136 0 0 84.04136 38.426 42.169)" gradientUnits="userSpaceOnUse"><stop stop-color="#AEB2D5"/><stop offset=".3" stop-color="#AEB2D5"/><stop offset=".75" stop-color="#484C89"/><stop offset="1" stop-color="#484C89"/></radialGradient></defs></svg>',
  "XAMPP": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path fill="#FB7A24" d="M16.792,11.923c0.113,0.043,0.226,0.079,0.334,0.128c0.45,0.203,0.715,0.553,0.748,1.044 c0.041,0.634,0.044,1.271,0.002,1.905c-0.049,0.732-0.725,1.292-1.483,1.271c-0.735-0.021-1.369-0.62-1.397-1.341 c-0.017-0.441-0.003-0.884-0.006-1.326c-0.001-0.239-0.003-0.242-0.245-0.243c-1.363-0.001-2.726,0.008-4.089-0.003 c-0.888-0.007-1.421,0.482-1.471,1.46c-0.019,0.38-0.1,0.727-0.357,1.018c-0.397,0.451-0.898,0.601-1.472,0.466 c-0.554-0.131-0.867-0.522-1.035-1.048c-0.117-0.367-0.056-0.737,0.012-1.094c0.341-1.797,1.366-3.006,3.125-3.555 c0.357-0.112,0.731-0.166,1.105-0.166c0.94,0.001,1.881,0.001,2.821-0.001c0.128,0,0.257-0.012,0.385-0.021 c0.702-0.051,1.166-0.511,1.22-1.352c0.004-0.064,0-0.129,0.001-0.193c0.011-0.788,0.605-1.396,1.393-1.425 c0.787-0.029,1.438,0.527,1.493,1.318c0.076,1.083-0.265,2.046-0.913,2.907C16.903,11.751,16.819,11.816,16.792,11.923z M8.249,10.436c-0.258-0.008-0.571,0.018-0.882-0.035c-0.536-0.09-0.876-0.39-1.02-0.916C6.19,8.912,6.25,8.388,6.698,7.96 C7.154,7.526,7.694,7.4,8.285,7.645c0.52,0.216,0.859,0.731,0.89,1.293C9.2,9.382,9.178,9.828,9.182,10.272 c0.001,0.116-0.043,0.167-0.161,0.165C8.781,10.434,8.542,10.436,8.249,10.436z M21.682,0H2.318C1.102,0,0.116,0.986,0.116,2.202 v19.317c0,1.37,1.111,2.481,2.481,2.481h18.807c1.37,0,2.481-1.111,2.481-2.481V2.202C23.884,0.986,22.898,0,21.682,0z M20.125,12.473c0.519,0.804,0.733,1.69,0.677,2.657c-0.108,1.886-1.413,3.474-3.25,3.916c-2.585,0.623-4.566-0.923-5.233-2.794 c-0.109-0.304-0.16-0.622-0.224-0.985c-0.068,0.414-0.115,0.789-0.264,1.134c-0.697,1.617-1.884,2.603-3.665,2.799 c-2.104,0.232-4.048-1.067-4.632-3.084c-0.25-0.863-0.175-1.747-0.068-2.625c0.08-0.653,0.321-1.268,0.632-1.848 c0.057-0.106,0.057-0.184-0.01-0.285c-0.561-0.845-0.779-1.777-0.7-2.784C3.43,8.035,3.56,7.52,3.805,7.038 C4.52,5.626,6.09,4.427,8.193,4.626c1.849,0.175,3.562,1.77,3.83,3.564c0.013,0.09,0.039,0.178,0.068,0.311 c0.044-0.241,0.076-0.439,0.118-0.636c0.344-1.63,1.94-3.335,4.201-3.357c2.292-0.021,3.99,1.776,4.31,3.446 c0.17,0.888,0.089,1.776-0.103,2.663c-0.112,0.517-0.31,1.008-0.524,1.492C20.034,12.245,20.043,12.345,20.125,12.473z"/></svg>',
  "MariaDB": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><rect width="128" height="128" rx="26" fill="#fff"/><g transform="translate(14 14.3) scale(.78)"><path fill="#003545" d="M127.403 22.767a1.82 1.82 0 0 0-1.24-.414c-1.236 0-2.833.838-3.693 1.287l-.34.175a11.7 11.7 0 0 1-4.612 1.16a65 65 0 0 0-4.896.34c-10.91 1.121-15.777 9.484-20.464 17.57c-2.552 4.399-5.188 8.969-8.802 12.46q-1.121 1.088-2.378 2.02c-3.74 2.78-8.435 4.765-12.088 6.17c-3.518 1.345-7.359 2.553-11.066 3.722c-3.4 1.07-6.609 2.082-9.56 3.178q-1.718.632-3.459 1.205c-2.688.872-4.626 1.54-7.458 3.49a48 48 0 0 0-2.963 2.183a31.3 31.3 0 0 0-5.913 6.227a36.8 36.8 0 0 1-4.966 5.961c-.598.584-1.659.872-3.248.872c-1.86 0-4.115-.384-6.501-.79c-2.462-.435-5.006-.85-7.188-.85c-1.771 0-3.13.29-4.141.873c0 0-1.708.995-2.427 2.282l.707.32a14.5 14.5 0 0 1 3.02 2.181a15.2 15.2 0 0 0 3.141 2.234c.365.134.695.344.97.616c-.296.436-.734.999-1.193 1.6c-2.517 3.296-3.987 5.377-3.145 6.511c.404.21.855.312 1.31.297c5.49 0 8.44-1.426 12.17-3.233c1.082-.522 2.182-1.06 3.491-1.615c2.182-.946 4.531-2.456 7.022-4.054c3.26-2.124 6.668-4.306 9.976-5.358a27.2 27.2 0 0 1 8.391-1.179c3.492 0 7.167.466 10.71.92c2.641.342 5.377.69 8.06.852a50 50 0 0 0 2.946.092a34 34 0 0 0 3.757-.196l.3-.105c1.883-1.158 2.765-3.64 3.618-6.04c.551-1.546 1.014-2.933 1.747-3.814q.065-.064.14-.117a.175.175 0 0 1 .213.034v.07c-.435 9.387-4.215 15.348-8.038 20.646l-2.552 2.736s3.573 0 5.607-.786c7.42-2.217 13.018-7.104 17.093-14.899a64 64 0 0 0 2.693-6.15c.07-.172.712-.496.65.407c-.021.267-.04.563-.061.874c0 .182 0 .37-.035.558c-.104 1.31-.414 4.076-.414 4.076l2.29-1.227c5.525-3.49 9.784-10.533 13.015-21.491c1.344-4.566 2.33-9.1 3.197-13.093c1.039-4.801 1.935-8.915 2.96-10.512c1.61-2.506 4.067-4.2 6.445-5.844c.323-.222.65-.437.97-.673c2.988-2.098 5.96-4.52 6.616-9.037v-.1c.474-3.37.073-4.228-.384-4.621z"/></g></svg>',
  "Java Swing": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><defs><linearGradient id="swg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5aa9e6"/><stop offset="1" stop-color="#0074BD"/></linearGradient></defs><rect x="10" y="20" width="108" height="88" rx="12" fill="url(#swg)"/><path d="M10 32a12 12 0 0 1 12-12h84a12 12 0 0 1 12 12v8H10z" fill="#0b4f80"/><circle cx="24" cy="30" r="3.5" fill="#EA2D2E"/><circle cx="36" cy="30" r="3.5" fill="#f5b83d"/><circle cx="48" cy="30" r="3.5" fill="#4cd964"/><rect x="22" y="52" width="46" height="9" rx="4" fill="#fff" opacity=".9"/><rect x="22" y="69" width="84" height="9" rx="4" fill="#fff" opacity=".55"/><rect x="22" y="86" width="30" height="12" rx="6" fill="#EA2D2E"/><rect x="58" y="86" width="30" height="12" rx="6" fill="#fff" opacity=".9"/></svg>',
  "MySQL": '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128"><rect width="128" height="128" rx="26" fill="#fff"/><g transform="translate(14 14) scale(.78125)"><path fill="#00618A" d="M116.948 97.807c-6.863-.187-12.104.452-16.585 2.341c-1.273.537-3.305.552-3.513 2.147c.7.733.809 1.829 1.365 2.731c1.07 1.73 2.876 4.052 4.488 5.268c1.762 1.33 3.577 2.751 5.465 3.902c3.358 2.047 7.107 3.217 10.34 5.268c1.906 1.21 3.799 2.733 5.658 4.097c.92.675 1.537 1.724 2.732 2.147v-.194c-.628-.8-.79-1.898-1.366-2.733l-2.537-2.537c-2.48-3.292-5.629-6.184-8.976-8.585c-2.669-1.916-8.642-4.504-9.755-7.609l-.195-.195c1.892-.214 4.107-.898 5.854-1.367c2.934-.786 5.556-.583 8.585-1.365l4.097-1.171v-.78c-1.531-1.571-2.623-3.651-4.292-5.073c-4.37-3.72-9.138-7.437-14.048-10.537c-2.724-1.718-6.089-2.835-8.976-4.292c-.971-.491-2.677-.746-3.318-1.562c-1.517-1.932-2.342-4.382-3.511-6.633c-2.449-4.717-4.854-9.868-7.024-14.831c-1.48-3.384-2.447-6.72-4.293-9.756c-8.86-14.567-18.396-23.358-33.169-32c-3.144-1.838-6.929-2.563-10.929-3.513c-2.145-.129-4.292-.26-6.438-.391c-1.311-.546-2.673-2.149-3.902-2.927C17.811 4.565 5.257-2.16 1.633 6.682c-2.289 5.581 3.421 11.025 5.462 13.854c1.434 1.982 3.269 4.207 4.293 6.438c.674 1.467.79 2.938 1.367 4.489c1.417 3.822 2.652 7.98 4.487 11.511c.927 1.788 1.949 3.67 3.122 5.268c.718.981 1.951 1.413 2.145 2.927c-1.204 1.686-1.273 4.304-1.95 6.44c-3.05 9.615-1.899 21.567 2.537 28.683c1.36 2.186 4.567 6.871 8.975 5.073c3.856-1.57 2.995-6.438 4.098-10.732c.249-.973.096-1.689.585-2.341v.195l3.513 7.024c2.6 4.187 7.212 8.562 11.122 11.514c2.027 1.531 3.623 4.177 6.244 5.073v-.196h-.195c-.508-.791-1.303-1.119-1.951-1.755c-1.527-1.497-3.225-3.358-4.487-5.073c-3.556-4.827-6.698-10.11-9.561-15.609c-1.368-2.627-2.557-5.523-3.709-8.196c-.444-1.03-.438-2.589-1.364-3.122c-1.263 1.958-3.122 3.542-4.098 5.854c-1.561 3.696-1.762 8.204-2.341 12.878c-.342.122-.19.038-.391.194c-2.718-.655-3.672-3.452-4.683-5.853c-2.554-6.07-3.029-15.842-.781-22.829c.582-1.809 3.21-7.501 2.146-9.172c-.508-1.666-2.184-2.63-3.121-3.903c-1.161-1.574-2.319-3.646-3.124-5.464c-2.09-4.731-3.066-10.044-5.267-14.828c-1.053-2.287-2.832-4.602-4.293-6.634c-1.617-2.253-3.429-3.912-4.683-6.635c-.446-.968-1.051-2.518-.391-3.513c.21-.671.508-.951 1.171-1.17c1.132-.873 4.284.29 5.462.779c3.129 1.3 5.741 2.538 8.392 4.294c1.271.844 2.559 2.475 4.097 2.927h1.756c2.747.631 5.824.195 8.391.975c4.536 1.378 8.601 3.523 12.292 5.854c11.246 7.102 20.442 17.21 26.732 29.269c1.012 1.942 1.45 3.794 2.341 5.854c1.798 4.153 4.063 8.426 5.852 12.488c1.786 4.052 3.526 8.141 6.05 11.513c1.327 1.772 6.451 2.723 8.781 3.708c1.632.689 4.307 1.409 5.854 2.34c2.953 1.782 5.815 3.903 8.586 5.855c1.383.975 5.64 3.116 5.852 4.879zM29.729 23.466c-1.431-.027-2.443.156-3.513.389v.195h.195c.683 1.402 1.888 2.306 2.731 3.513c.65 1.367 1.301 2.732 1.952 4.097l.194-.193c1.209-.853 1.762-2.214 1.755-4.294c-.484-.509-.555-1.147-.975-1.755c-.556-.811-1.635-1.272-2.339-1.952z"/></g></svg>'
};

/* ---------- CONTACT ----------
   Palitan ang mga "PALITAN" ng totoo mong info. Para magtanggal ng social, burahin lang ang line nito. */
window.CONTACT = {
  email: "nuarinkai@gmail.com",
  phone: "0931 107 1473",
  location: "Cainta, Rizal, Philippines",
  web3formsKey: "fb4d5f6e-4f9a-48ab-a3de-a9ef1f1f20b3",
  socials: [
    { name: "Facebook",  handle: "Kyrineallllll", url: "https://facebook.com/Kyrineallllll/",  icon: "fb" },
    { name: "Instagram", handle: "@kyrineal",     url: "https://www.instagram.com/kyrineal/",  icon: "ig" },
    { name: "Telegram",  handle: "@Kyrineal",     url: "https://t.me/Kyrineal",                icon: "tg" },
    { name: "TikTok",    handle: "@kyrineal",     url: "https://www.tiktok.com/@kyrineal",     icon: "tt" }
  ]
};

/* ---------- PROJECTS ----------
   IMAGES (optional, auto-detected - no code edit needed):
     images/projects/project-01.png      -> cover image (card + top of detail page)
     images/projects/project-01-1.png    -> gallery image 1
     images/projects/project-01-2.png    -> gallery image 2
     images/projects/project-01-3.png    -> gallery image 3
   (same pattern for 02, 03 ... 10).  If an image is missing, a styled placeholder shows instead.
   GALLERY SIZE: add  gallery: 10  to a project to show 10 gallery images (project-01-1.png ... project-01-10.png).
   Any number works. Without it, the gallery shows 3.
   "tech" names must match the TECH_ICONS above to show a logo (other names still show as a chip).
   "live" / "repo": put a link to show the Live Demo / Source Code buttons, or leave "" to hide them. */
window.PROJECTS = [
  {
    id: 1,
    title: "Guidance Record System",
    category: "Software Development",
    tagline: "Replacing paper-based discipline records with a fast, searchable system for school guidance counselors.",
    summary: "A Java desktop application that helps the guidance office record student offenses, track incidents, and generate monthly reports and charts. Built for Cainta Senior High School.",
    description: "A Java desktop app that lets Cainta Senior High School's guidance counselor record student offenses and replace paper-based records. It also generates monthly reports and charts.",
    year: "2023",
    role: "Developer",
    status: "Completed",
    gallery: 10,
    tech: ["Java", "Java Swing", "MySQL"],
    features: [
      { title: "Secure Login", text: "Login with a show-password option and an account-creation module that keeps access limited to authorized users." },
      { title: "Student Record Entry", text: "Log each student's name, track, strand, grade, section, adviser, and incident date in one clean form." },
      { title: "Standardized Offenses", text: "Choose from a list of 15 offense types, with up to 3 offenses and 3 incident witnesses per record." },
      { title: "Full Record Management", text: "Save, search, update, and delete records in seconds, with a confirmation message at every step." },
      { title: "Offense Navigation", text: "Browse offenses by grade level (11 and 12), track (Academic and TVL), strand, and section." },
      { title: "Monthly Reports", text: "Guidance report per section with offense counts and adviser, filterable by month, plus adviser, summary, and offense-count reports." },
      { title: "Visual Analytics", text: "Turn stored data into bar graphs, table views, and pie charts by section and by offense." },
      { title: "Built-in Help", text: "Uppercase-entry prompts keep data consistent and searchable, and a help section guides new users." }
    ],
    live: "",
    repo: ""
  },
  {
    id: 2,
    title: "Cainta Senior High School Website",
    category: "Web Development",
    tagline: "A modern, student-friendly website that brings school news, admission information, and contact channels into one place.",
    summary: "A responsive website for Cainta Senior High School featuring an animated landing page, a school news and sports carousel, an interactive FAQ section, and a contact form. Built with HTML, CSS, and JavaScript.",
    description: "A responsive website for Cainta Senior High School with an animated landing page, a news carousel, an interactive FAQ, and a contact form. It gives students and parents a clear online presence for the school.",
    year: "2024",
    role: "Developer",
    status: "Completed",
    gallery: 4,
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      { title: "Animated Landing Page", text: "Responsive landing page with an animated typing headline and an enrollment call to action." },
      { title: "Sticky Navigation", text: "Sticky navigation that jumps smoothly to the Home, About, News, Tracks, and Contact sections." },
      { title: "News & Sports Carousel", text: "News and sports report carousel with thumbnail previews and “Read more” links." },
      { title: "Interactive FAQ Cards", text: "Easy-to-scan cards covering admission, requirements, programs, location, tuition, and career guidance." },
      { title: "Contact Form", text: "Contact form for visitor comments and suggestions, with name, email, and message fields." },
      { title: "Quick Contact Links", text: "Quick links to the school’s social media, email, and phone contacts." },
      { title: "Dark Gradient Design", text: "Dark gradient design with a consistent pink accent color and the school logo." },
      { title: "Image-Rich Sections", text: "Sections featuring the school campus and student achievements." }
    ],
    live: "",
    repo: ""
  },
  {
    id: 3,
    title: "One Cainta College Clinic Record Management System",
    category: "Software Development",
    tagline: "Digitizing campus clinic visits and student health records into one organized, searchable, and report-ready system.",
    summary: "A Java desktop application that helps the One Cainta College clinic manage student admissions, health records, and medicine monitoring. It includes a live dashboard, monthly reports, and PDF and CSV exports.",
    description: "A Java desktop system for One Cainta College's clinic that manages visits, student health records, and medicine monitoring. It includes a live dashboard, reports, and PDF/CSV exports.",
    year: "2025",
    role: "Developer",
    status: "Completed",
    gallery: 12,
    tech: ["Java", "Java Swing", "MySQL"],
    features: [
      { title: "Secure Login", text: "Login with a show-password option and an account-creation module that keeps access limited to authorized staff." },
      { title: "Live Home Dashboard", text: "Live counters for registered students, medicine needs, and persons with disability, plus a BMI distribution chart." },
      { title: "Clinic Admission Records", text: "Log student ID, course, year level, section, date, time in and out, reason, symptoms, treatment, and guardian contact." },
      { title: "Student Health Records", text: "Keep height, weight, age, blood pressure, allergies, medical conditions, disability, and medicine needs for every student." },
      { title: "Automatic BMI", text: "Body Mass Index is calculated automatically and interpreted by weight category." },
      { title: "Search, Update & Delete", text: "Find any record by student ID, then update or delete it whenever needed." },
      { title: "Medicine Monitoring", text: "A monitoring list of students who require regular medication, shown right on the home dashboard." },
      { title: "Visual Reports", text: "Bar graphs and pie charts for monthly admission rates, common reasons for admission, medical conditions, and persons with disability." },
      { title: "Searchable Databases", text: "Admission and student record databases that can be searched by clinic ID." },
      { title: "PDF & CSV Export", text: "Export clinic data as PDF or CSV files." },
      { title: "Clear All Data", text: "A clear-all-data option for resetting the system when needed." },
      { title: "Built-in Help", text: "A help section and chart capture guidance support new users." }
    ],
    live: "",
    repo: ""
  },
  {
    id: 4,
    title: "Digital Design Portfolio Website",
    category: "Web Development",
    tagline: "A personal portfolio that turns digital design work into a polished storefront for prospective clients.",
    summary: "A responsive portfolio website that showcases digital design services, including print documents, visual presentations, video editing, social media posts, and photo editing. It features animated sections, detailed service pages, and a contact form. Built with HTML, CSS, and JavaScript.",
    description: "A responsive portfolio website that showcases digital design services such as print, presentations, video editing, and photo editing. Each service has its own page with samples, pricing, and a contact form.",
    year: "2025",
    role: "Designer and Developer",
    status: "Completed",
    gallery: 3,
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      { title: "Animated Hero Section", text: "Typing headline animation and a clear “Hire me now” call to action." },
      { title: "Sticky Navigation", text: "Sticky navigation that jumps to the Home, About, Services, and Contact sections." },
      { title: "Services Carousel", text: "Carousel with preview thumbnails and “Read more details” links." },
      { title: "Dedicated Service Pages", text: "Separate pages for print documents, visual presentations, video editing, social media posts, and photo editing." },
      { title: "Sample Galleries", text: "Galleries showing real design work for each service." },
      { title: "Transparent Service Info", text: "Pricing, free customization, revision terms, and file formats shown upfront." },
      { title: "Buy Now Call to Action", text: "A “Buy Now” button on every service offering." },
      { title: "Contact Form", text: "Contact form for client inquiries with name, email, and message fields." },
      { title: "Quick Contact Links", text: "Quick links to social media, email, and phone contacts." },
      { title: "Dark Brand Theme", text: "Dark theme with a consistent, vibrant brand palette." }
    ],
    live: "",
    repo: ""
  },
  {
    id: 5,
    title: "Veterinary Clinic Management System",
    category: "Software Development",
    tagline: "Bringing pet admissions, check-ups, and clinic analytics into one organized, easy-to-use system for veterinary staff.",
    summary: "A Java desktop application that helps a veterinary clinic register pet patients, record check-ups and follow-ups, and monitor visit trends. It includes a live dashboard, visual reports, and PDF and CSV exports.",
    description: "A Java desktop system for a veterinary clinic to register pets, record check-ups, and monitor visit trends. It features a live dashboard, visual reports, and PDF/CSV exports.",
    year: "2025",
    role: "Developer",
    status: "Completed",
    gallery: 9,
    tech: ["Java", "Java Swing", "MySQL"],
    features: [
      { title: "Secure Login", text: "Login with a show-password option and an account-creation module that keeps access limited to authorized staff." },
      { title: "Live Home Dashboard", text: "Live counters for check-up patients, emergency admissions, and follow-up consultations, with charts of the most common species and breeds and a monitoring list of recent visits with reason and symptoms." },
      { title: "Pet Admission & Check-Up", text: "One form for the pet profile, owner information, visit details, diet, behavior, lifestyle, and changes in appetite or water intake." },
      { title: "Search, Update & Delete", text: "Find any record by clinic ID, then update or delete it whenever needed." },
      { title: "Predefined Visit Reasons", text: "Choose from general check-up, vaccination, deworming, treatment of illness, follow-up consultation, and emergency care." },
      { title: "Visual Reports", text: "A bar graph of daily admission rate by month and a pie chart of the common reasons for visits." },
      { title: "Searchable Database Table", text: "A searchable table of all patient visits with pet, owner, and visit details." },
      { title: "PDF & CSV Export", text: "Export patient data as PDF or CSV files, with a clear-all-data option when needed." }
    ],
    live: "",
    repo: ""
  },
  {
    id: 6,
    title: "AEGIS – Anti-Cheating Examination System",
    category: "Software Development",
    tagline: "Protecting the integrity of online exams with timed assessments, violation tracking, and clear oversight for teachers and administrators.",
    summary: "A role-based desktop examination platform built with VB.NET and Microsoft Access. Students take timed exams, teachers create and monitor assessments, and administrators oversee users, activity logs, and violation analytics.",
    description: "A role-based VB.NET exam platform where students take timed exams while teachers and admins monitor scores, sessions, and violations. It keeps online exams fair with logs and analytics.",
    year: "2025",
    role: "Developer",
    status: "Prototype",
    gallery: 15,
    tech: ["VB.NET", "Microsoft Access"],
    features: [
      { title: "Role-Based Access", text: "Separate access for students, teachers, and administrators, with account creation and a show-password option." },
      { title: "Student Dashboard", text: "Counters for exams taken, missed, and pending, session logs, editable profile information, and an exam list panel with subjects, titles, deadlines, and scores." },
      { title: "Timed Multiple-Choice Exams", text: "Exams with a per-exam duration, plus next and submit controls." },
      { title: "Instant Results & Violations", text: "Instant score, pass or fail status, violation count, a top 10 student leaderboard, and a violation record per exam showing type and number." },
      { title: "Teacher Exam Management", text: "Create, edit, update, and delete exams with questions, four choices, correct answer, duration, and deadline." },
      { title: "Sections & Scores", text: "Section and enrollment lists, plus exam scores per section and per exam." },
      { title: "Session Activity Logs", text: "Student session activity with login time, logout time, and violation count." },
      { title: "Exam Analytics Graph", text: "A graph of quiz performance right on the teacher dashboard." },
      { title: "User Database Management", text: "Administrators manage teacher and student databases with search, save, update, and delete." },
      { title: "System Activity Logs", text: "A trail of system activity showing the role, timestamp, and action." },
      { title: "Real-Time Analytics", text: "Real-time statistics of violations per course and section." },
      { title: "PDF & CSV Export", text: "Export lists, scores, logs, and analytics to PDF and CSV." }
    ],
    live: "",
    repo: ""
  },
  {
    id: 7,
    title: "QuickPOS – POS and Inventory Management System",
    category: "Software Development",
    tagline: "Speeding up counter sales while keeping stock, pricing, and sales performance under control for beverage shops.",
    summary: "A VB.NET point-of-sale and inventory system built for milk tea and coffee shops. It combines a fast cashier screen with ingredient tracking, sales analytics, receipt printing, and role-based access.",
    description: "A VB.NET point-of-sale and inventory system for milk tea and coffee shops with a fast cashier screen, ingredient tracking, and sales analytics. It also supports receipt printing and role-based access.",
    year: "2026",
    role: "Developer",
    status: "Completed",
    gallery: 15,
    tech: ["VB.NET", "Microsoft Access"],
    features: [
      { title: "Role-Based Login", text: "Separate admin and cashier accounts, with a forgot password option." },
      { title: "Admin Dashboard", text: "Total orders today, total sales today, a low-stock table, and a best-seller chart." },
      { title: "Cashier POS Screen", text: "A category carousel, flavor grid, and product search for fast order taking." },
      { title: "Size Selection", text: "Per-size pricing for medium, large, and grande." },
      { title: "Order List", text: "Quantity controls, an automatic running total, and delete and complete actions." },
      { title: "Product Management", text: "Manage products by category with edit, disable, save, and delete functions." },
      { title: "Inventory Monitoring", text: "Track stock quantity and last-updated dates for every ingredient." },
      { title: "Ingredient Catalog", text: "SKU, package size, unit, cost per unit, and reorder level for each ingredient." },
      { title: "Results Analytics", text: "Monthly sales and best-seller category charts with a month filter." },
      { title: "User Management", text: "Manage users with roles and active or inactive status." },
      { title: "Activity Log & Backup", text: "A log of user logins and logouts, plus a system data backup by date range exported to Excel." },
      { title: "Customizable Receipts", text: "Store logo, timestamp, cashier name, transaction ID, and footer message." },
      { title: "Printing Options", text: "Automatic printing, 58mm and 80mm thermal paper, A4, and Letter, plus a test receipt." },
      { title: "Account Settings", text: "Profile updates and password changes." },
      { title: "CSV & PDF Exports", text: "Export product, inventory, and log tables as CSV or PDF." },
      { title: "Built-in Help Center", text: "A help center chat that supports staff while they work." }
    ],
    live: "",
    repo: ""
  },
  {
    id: 8,
    title: "Leopoldo’s Pizza House – POS and Inventory Management System",
    category: "Web Development",
    tagline: "One platform that takes a pizza house from online ordering to kitchen, stock, and sales insights.",
    summary: "A role-based web system for a pizza chain, combining customer online ordering and order tracking with staff order handling and an admin control room. It includes inventory-aware menus, promos, sales forecasting, reports, and review moderation.",
    description: "A role-based web system for a pizza chain covering online ordering, order tracking, inventory-aware menus, and an admin control room. It includes sales forecasting and exportable reports.",
    year: "2026",
    role: "Developer",
    status: "Completed",
    gallery: 12,
    tech: ["HTML", "CSS", "JavaScript", "PHP", "XAMPP", "MySQL"],
    features: [
      { title: "Three User Roles", text: "Customer, staff, and admin, each with its own access and dashboard." },
      { title: "Customer Chatbot", text: "Answers common questions and escalates to live customer support handled by staff." },
      { title: "Online Menu", text: "A categorized menu with search, wishlist, and live stock display." },
      { title: "Shopping Cart", text: "Quantity controls with an automatic subtotal, delivery fee, and VAT." },
      { title: "COD & GCash Payments", text: "Cash on delivery and GCash, with staff confirmation of GCash payments." },
      { title: "Real-Time Order Tracking", text: "Follow each order from pending to delivered with a live delivery progress view." },
      { title: "Customer Dashboard", text: "Order history, spending trends, favorites, saved addresses, and active promos, plus suggestions based on a customer’s most frequent orders." },
      { title: "Promos & Hot Deals", text: "Store promos such as buy 1 get 1 offers and family deals." },
      { title: "Staff Order Queue", text: "Inspect order details and update order statuses." },
      { title: "Review Moderation", text: "Staff approve or flag customer reviews before they appear publicly." },
      { title: "Menu Manager", text: "Add, edit, and delete items, with prices, stock levels, and low-stock indicators." },
      { title: "Promo Manager", text: "Create and schedule promotions." },
      { title: "Admin Dashboard", text: "Revenue, expected orders, sales forecast, rush alerts, and at-risk customer insights." },
      { title: "User Management", text: "Search, role and status filters, and account activation or deactivation." },
      { title: "Sales Reports & Export", text: "Reports by day, week, month, or custom period with best-selling products, exported to Excel and PDF, plus print support." },
      { title: "Settings & Accounts", text: "Settings and account management for all roles." }
    ],
    live: "",
    repo: ""
  },
  {
    id: 9,
    title: "Bliss & Bright Learning Hub – Preschool and Parent Communication Platform",
    category: "Web Development",
    tagline: "Keeping parents close to their child’s learning journey through daily updates, announcements, and direct messaging.",
    summary: "A web platform for a playschool and tutorial center that pairs a welcoming public website with a private parent portal and an admin control room. Teachers post daily learning journals and announcements, and parents follow along and message the school.",
    description: "A web platform for a preschool that connects parents to daily learning journals, announcements, and direct chat with the school. Admins manage students, parents, and posts from one dashboard.",
    year: "2026",
    role: "Developer",
    status: "Completed",
    gallery: 12,
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "XAMPP"],
    features: [
      { title: "Public Website", text: "About, Programs, Activities, and Contact sections that introduce the school to families." },
      { title: "Secure Login & Roles", text: "Login with a show-password option, forgot password, and account creation, with separate access for parents and administrators." },
      { title: "Announcements Carousel", text: "A parent portal carousel showing the latest school announcements." },
      { title: "Daily Learning Journal", text: "A private journal per child, with notes and photos about their day." },
      { title: "Reactions & Comments", text: "Parents react to journal entries and leave comments for the teacher." },
      { title: "Parent–School Chat", text: "Direct chat between parents and the school, with an admin chat inbox and an unread message counter." },
      { title: "Admin Overview Dashboard", text: "Total students, journal entries today, unread messages, students needing a journal entry, and a recent activity feed." },
      { title: "Student Manager", text: "Students organized by section, with search, register, edit, and delete functions." },
      { title: "Parent Directory", text: "Search, section and status filters, and parent-to-child linking." },
      { title: "Announcement Manager", text: "Post date, section-based audience, and an optional image for each announcement." },
      { title: "Journal Manager", text: "Post, edit, and delete entries that are visible only to the selected child’s parent." },
      { title: "Admin Account Settings", text: "Manage the profile, contact details, password changes, and school information." }
    ],
    live: "",
    repo: ""
  },
  {
    id: 10,
    title: "Benjie’s Music Player – Spotify-Inspired Android Audio App",
    category: "Mobile App",
    tagline: "A Spotify-inspired Android player that brings music, podcasts, playlists, and listening stats into one polished mobile experience.",
    summary: "An Android audio application built with Java, XML, and SQLite, featuring full playback controls, user playlists, imported music files, and podcast browsing. It also supports background playback, notification controls, and a floating Picture-in-Picture player.",
    description: "A Spotify-inspired Android audio app with playlists, imported music, podcasts, and background playback with Picture-in-Picture. Built with Java, XML, and SQLite as a group project.",
    year: "2026",
    role: "Developer (Group Project)",
    status: "Completed",
    gallery: 3,
    tech: ["Java", "XML", "SQLite", "Android Studio"],
    features: [
      { title: "Account Management", text: "Sign up with password validation, login, a show-password option, and password reset." },
      { title: "Spotify-Inspired Home", text: "Recents, popular radio, albums featuring songs you like, and daily recommendations." },
      { title: "Music, Podcast & Following", text: "Separate tabs for music, podcasts, and followed channels." },
      { title: "Full Playback Controls", text: "Play, pause, next, previous, shuffle, loop, queue, and a sleep timer." },
      { title: "Volume & Seek Bar", text: "Volume control and a draggable seek bar with current time and total duration." },
      { title: "Import Your Own Music", text: "Import your own music and video files into the library." },
      { title: "Playlists", text: "Create, view, rename, and delete playlists, backed by SQLite." },
      { title: "Podcast Browsing", text: "Browse podcasts and play episodes." },
      { title: "Search & Categories", text: "Search with browsable genre and mood categories." },
      { title: "Personal Library", text: "Playlists, podcasts, followed items, and imported music in one place." },
      { title: "Listening Statistics", text: "Total plays, minutes listened, top songs, top artists, and top podcasts." },
      { title: "Background Playback", text: "Persistent playback with media controls in the notification panel." },
      { title: "Picture-in-Picture", text: "A floating player for videos and podcasts." },
      { title: "Appearance Themes", text: "Live theme previews, including an automatic seasonal theme." },
      { title: "Settings & Privacy", text: "Profile photo, display name, password change, clear listening history, and account deletion." },
      { title: "Tested & Verified", text: "19 test cases, all passed on an emulator and a physical Android device." }
    ],
    live: "",
    repo: ""
  }

];

/* ---------- SCREENSHOT FIX ----------
   Keeps project screenshots (cover on the card + preview window on the project page) fully visible,
   so the left and right sides are not cut off. */
(function () {
  if (typeof document === "undefined") return;
  var s = document.createElement("style");
  s.textContent =
    ".proj-media, .pj-screen { aspect-ratio: 16 / 9; }" +
    ".proj-media img, .pj-screen img { object-fit: contain; background: #050505; }";
  document.head.appendChild(s);
})();