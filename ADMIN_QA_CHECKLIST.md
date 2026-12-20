# Admin QA & Security Verification Checklist

## 1. Authentication & Route Protection
- [ ] Open `/admin` while logged out -> Automatically redirects to `/admin/login`.
- [ ] Attempting to open `/admin/projects`, `/admin/settings`, `/admin/reviews`, `/admin/questions`, `/admin/leads` directly redirects to login.
- [ ] Login with invalid email or password shows a clear Arabic error message.
- [ ] Login with `ibrahimnayef.2004@gmail.com` + valid password opens `/admin` successfully.
- [ ] Logout button ends the session and redirects to `/admin/login`.
- [ ] View page source of `/admin/login` -> `<meta name="robots" content="noindex, nofollow">` is active.

## 2. Projects Management (`/admin/projects`)
- [ ] **Add new project:** Open `/admin/projects/new`, fill Arabic and English tabs, auto-generate slug, add tech stack tags, upload cover image, and save -> Success message appears and project redirects to list.
- [ ] **Instant revalidation:** Project appears immediately in `/portfolio` and `/` without rebuild.
- [ ] **Edit project:** Change title or sector -> Save -> Updated immediately in public site.
- [ ] **Publish / Unpublish:** Click toggle status -> Project immediately disappears/reappears on `/portfolio`.
- [ ] **Reorder:** Click Up/Down arrows -> Sort order updates in database and public listing.
- [ ] **Delete project:** Click trash icon -> Modal asks for confirmation (never native `alert()`) -> On confirm, project row and its uploaded images are deleted from Storage.

## 3. Contact & Social Links (`/admin/settings`)
- [ ] Update Arabic & English brand names, email, and WhatsApp number -> Save -> Header, Footer, and floating WhatsApp update immediately.
- [ ] Enter phone number `+966501234567` -> Verifies public site renders with `dir="ltr"` so `+` sign stays on the left.
- [ ] **Add social link:** Select platform from dropdown, paste valid URL -> Adds with correct icon.
- [ ] **URL validation:** Paste a Facebook URL under GitHub -> Rejects with clear domain mismatch error.
- [ ] **Hide / Show:** Toggle visibility icon -> Icon disappears/reappears in footer preview and live footer.
- [ ] **Delete social link:** Click trash icon -> Removed from database and footer.

## 4. Reviews & Testimonials (`/admin/reviews`)
- [ ] **Public submission:** Submit review from home page ("شاركنا تقييمك") -> Shows thank-you notice.
- [ ] Review appears under `/admin/reviews` in **Pending** tab with a pending count badge in the sidebar.
- [ ] **Approve review:** Click "قبول ونشر" -> Moves to Approved tab and appears in live homepage.
- [ ] **Reject review:** Click "رفض" -> Moves to Rejected tab and does not appear on homepage.
- [ ] **Edit typo:** Click edit icon on any review -> Fix typo in modal -> Updates immediately.
- [ ] **Add manual review:** Click "إضافة تقييم يدوياً" -> Enter client name, role, rating, and publish -> Appears live.
- [ ] **Delete review:** Click delete icon -> Modal confirms -> Deleted permanently.

## 5. Questions & FAQ (`/admin/questions`)
- [ ] **Public submission:** Submit question from home page ("اطرح سؤالاً") with email -> Shows thank-you message.
- [ ] Appears under `/admin/questions` in **Pending** tab with sidebar badge.
- [ ] **Answer question:** Write response, check "إظهار للعامة في FAQ" -> Appears in homepage accordion.
- [ ] **Email response:** If question has an email, check "إرسال نسخة للإيميل عبر Resend" -> Answer is emailed to the client.
- [ ] **Hide question:** Click eye-off icon -> Status changes to hidden and disappears from public FAQ.
- [ ] **Delete question:** Click trash icon -> Modal confirms -> Deleted permanently.

## 6. Leads Management (`/admin/leads`)
- [ ] Submit contact form from `/contact` with calculator attachment.
- [ ] Appears under `/admin/leads` in **New** tab with sidebar badge.
- [ ] Click green WhatsApp button -> Opens `https://wa.me/<phone>` with pre-filled greeting.
- [ ] Change status to "تم التواصل" or "مؤهل" -> Badge and status pill update immediately.
- [ ] Expand calculator details -> View exact weeks and features chosen by the client.
- [ ] Delete lead -> Modal confirms -> Deleted permanently.