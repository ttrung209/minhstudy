# 🚀 Hướng dẫn Publish MinhStudy lên `https://minhstudy.com` (Vercel)

Mọi file cấu hình (`vercel.json`, `api/*`, `lib/cloudTts.js`, SEO & PWA manifest cho `minhstudy.com`) đã sẵn sàng!

## 1. Deploy lên Vercel (chỉ 1 lệnh)
```bash
cd /Users/trungle/Documents/GoogleAIProjects/KidiGo
npx vercel --prod
```
*(Lần đầu sẽ mở trình duyệt đăng nhập Vercel miễn phí, đặt tên project là `minhstudy` và bấm Enter chấp nhận mặc định.)*

## 2. Gắn `GEMINI_API_KEY` (1 Key duy nhất cho AI Ảnh + Tập nói + Giọng Cloud)
1. Lấy key miễn phí tại https://aistudio.google.com/apikey
2. Vào **Vercel Dashboard → Project `minhstudy` → Settings → Environment Variables**
3. Thêm biến:
   - **Key**: `GEMINI_API_KEY`
   - **Value**: dán key bạn vừa tạo
4. *(Tùy chọn)* Nếu muốn thêm giọng Azure Neural (`en-US-AnaNeural`): thêm `AZURE_SPEECH_KEY` và `AZURE_SPEECH_REGION=southeastasia`.
5. Vào tab **Deployments → Redeploy** để áp dụng.

## 3. Gắn domain `minhstudy.com` vào Vercel
1. Trong **Vercel → Project `minhstudy` → Settings → Domains** → nhập `minhstudy.com` → bấm **Add** (Vercel sẽ tự gợi ý thêm cả `www.minhstudy.com` redirect về `minhstudy.com`).
2. Vào trang quản lý DNS của nơi bạn mua `minhstudy.com` và thêm 2 dòng:
   - `A` | `@` | `76.76.21.21`
   - `CNAME` | `www` | `cname.vercel-dns.com`
3. Chờ 2–5 phút → mở **`https://minhstudy.com`** trên điện thoại & máy tính (tự động cấp SSL HTTPS + Micro + PWA)!
