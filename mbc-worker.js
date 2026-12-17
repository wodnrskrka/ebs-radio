// MBC 라디오 스트림 주소 중계 (Cloudflare Workers용)
// 표준FM(sfm), FM4U(mfm)의 그때그때 바뀌는 재생 주소만 받아서 돌려줍니다.
export default {
  async fetch(request) {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' };
    const ch = new URL(request.url).searchParams.get('ch');
    if (!['sfm', 'mfm'].includes(ch)) {
      return new Response('ch=sfm 또는 ch=mfm', { status: 400, headers: cors });
    }
    const r = await fetch('https://sminiplay.imbc.com/aacplay.ashx?agent=webapp&channel=' + ch, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const text = (await r.text()).trim();
    if (!text.startsWith('https://')) {
      return new Response('MBC 주소를 받지 못했습니다', { status: 502, headers: cors });
    }
    return new Response(text, { headers: { ...cors, 'Content-Type': 'text/plain; charset=utf-8' } });
  }
};
