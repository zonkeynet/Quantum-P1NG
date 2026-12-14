"use strict";
// Both web and tests use zlib (Android InflaterInputStream), standard Base64 and the same byte ceiling.
async function skillQr(raw) {
  if (!raw.length || raw.length>16384) throw Error("size");
  const stream=new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"));
  const compressed=await new Response(stream).arrayBuffer();
  const code="QSK1:"+btoa(String.fromCharCode(...new Uint8Array(compressed)));
  if (code.length>2331) throw Error("QR capacity");
  return {code,svg:window.QP1NG_QR.renderSVG(code,{ecc:"M",border:4})};
}
if (typeof module!=="undefined") module.exports=skillQr;
