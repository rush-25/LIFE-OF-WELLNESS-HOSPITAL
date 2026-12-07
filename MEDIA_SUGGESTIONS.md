# Media Suggestions — Life of Wellness Hospital

This guide lists recommended **additional photos and videos** to elevate the Life of Wellness Hospital website even further, along with technical specs so every asset loads fast and stays sharp across mobile and wide desktop screens.

---

## 1. Photos Already Integrated (All WebP)

The following authentic hospital assets have been organized into `public/images/hospital/` and `public/images/`:

- **Campus & Spaces**: `campus-exterior.webp`, `campus-entrance-pharmacy.webp`, `campus-signboard.webp`, `ward-beds.webp`
- **Clinical Departments**: `team-opd-care.webp`, `opd-nurse-patient.webp`, `dialysis-unit.webp`, `dialysis-treatment.webp`, `cardiac-cath-lab.webp`, `surgical-theatre.webp`, `dental-care.webp`, `diagnostics-lab.webp`, `emergency-entrance.webp`, `emergency-defibrillator.webp`, `icu-critical-care.webp`, `counselling-support.webp`
- **CGC Foundation Governing Board**: `founder-kingsley.webp` (Chairman), `board-sampath-pieris.webp` (CEO), `board-dulani-swarnalatha.webp` (Director), `board-thimri-wanigasinghe.webp` (Director), `board-shehara-wanigasinghe.webp` (Director)
- **Video**: `public/videos/bypass-surgery.mp4` (embedded on Home and Cardiology & Bypass Heart Surgery pages)

---

## 2. Recommended Additional Photos (WebP)

| Priority | Placement | Suggested Shot | Recommended Aspect Ratio & Resolution |
| :--- | :--- | :--- | :--- |
| **High** | **Homepage Hero Banner** | Wide horizontal shot of a smiling Life of Wellness doctor consulting warmly with a Sri Lankan patient in a bright Seeduwa consultation room (leave slightly darker/calmer space on the left for hero text). | `16:9` · `1920×1080` (WebP, `< 200 KB`) |
| **High** | **Doctors & Medical Team Directory** | Consistent, well-lit headshots of confirmed consulting doctors (OPD Medical Officer, Nephrologist, Cardiologist, Dental Surgeon, Counsellor) wearing white coats against a clean neutral wall. | `1:1` or `4:5` · `800×800` (WebP, `< 80 KB` each) |
| **High** | **Hospital Reception & Waiting Area** | Real wide photo of the Seeduwa reception counter and patient waiting lounge to build immediate arrival familiarity for first-time visitors. | `16:10` · `1600×1000` (WebP, `< 150 KB`) |
| **Medium** | **On-Site Pharmacy Interior** | Real photo of the hospital pharmacy counter with pharmacist assisting a patient (complements `campus-entrance-pharmacy.webp`). | `4:3` · `1200×900` (WebP, `< 120 KB`) |
| **Medium** | **Counselling & Support Suite** | Warm, peaceful photo of the actual Seeduwa counselling / family support room (natural light, comfortable seating, calm ambience). | `16:10` · `1600×1000` (WebP, `< 140 KB`) |
| **Medium** | **Patient Stories / Community Outreach** | Consented photos of recovered patients or community health camps / CGC Foundation medical outreach events in Seeduwa & Sri Lanka. | `16:10` · `1600×1000` (WebP, `< 150 KB`) |
| **Low** | **Parking & Colombo Road Landmark View** | Clear daytime street-level shot from Colombo Road (A3) showing the hospital sign and entrance driveway to help visitors find the location easily. | `16:9` · `1600×900` (WebP, `< 150 KB`) |

---

## 3. Recommended Additional Videos (MP4 / WebM)

| Priority | Placement | Suggested Video Concept | Ideal Duration & Target Size |
| :--- | :--- | :--- | :--- |
| **High** | **About Us — Founding Vision** | **Founder's Message**: Short 60–90 second welcome message from Rev. Prophet W.A.D. Kingsley sharing the vision of Life of Wellness Hospital and the CGC Foundation ("Your Health, Our Mission"). | `60–90 sec` · `1080p MP4 (H.264)` · `< 15 MB` |
| **High** | **Homepage / Facilities Tour** | **60-Second Hospital Walkthrough**: Smooth stabilized tour starting from the Colombo Road entrance → reception → OPD → Dialysis Unit → inpatient ward → Pharmacy. | `45–60 sec` · `1080p MP4` · `< 12 MB` |
| **Medium** | **Kidney Dialysis Page** | **Inside the Dialysis Unit**: Calm 30–45 second clip showing the dialysis chairs, hygiene setup, and nursing team explaining how patients register for free dialysis support. | `30–45 sec` · `1080p MP4` · `< 10 MB` |
| **Medium** | **Patient Stories Page** | **Consented Patient & Family Testimonials**: Short 45–60 second video reflections (with Sinhala/Tamil/English subtitles) from patients who received free care. | `45–60 sec` · `1080p MP4` · `< 12 MB` |
| **Medium** | **Homepage Hero (Optional)** | **Silent Ambient Hero Loop**: Soft 10–15 second muted looping b-roll of doctors, nurses, and the sunlit Seeduwa campus for subtle motion behind the hero headline. | `10–15 sec` · `720p/1080p MP4 (no audio)` · `< 4 MB` |

---

## 4. Technical Optimization Tips

1. **Images — WebP Only**: Export all new photos as `.webp` (`quality 82–88`, max width `1920px` for banners and `1200px` for cards/gallery) to keep mobile page loads fast.
2. **Compress `bypass-surgery.mp4` for Mobile Data**: The current `public/videos/bypass-surgery.mp4` is ~60 MB. Before production deployment, consider compressing it with FFmpeg (`-crf 26 -movflags +faststart -vf scale=1280:-2`) to bring it down to ~8–12 MB so it starts playing instantly on Sri Lankan mobile 4G connections.
3. **Consent & Privacy**: Ensure written consent is documented for any identifiable patients in photos or video testimonials before publishing.
