# Reel 11: الدالة اللوغاريتمية (75s, with voice)

The first reel with a recorded voiceover (`voice.flac`, 72.5 s). The captions and animation are timed to it from Whisper word timestamps (`words.json`, made with `tools/transcribe.py`) corrected with silence detection. `render.js` mixes the voice under the sound effects.

| Time | Voiceover | On screen |
|---|---|---|
| 0.0 – 5.6 | تخيّل نعطيك العدد e³، ونقولك استخرجلي الأسّ اللي راه مخبّي فيه! | 20.0855… = e^[?] with a padlock on the exponent |
| 5.6 – 8.9 | ساهلة؟ هنا وين تدخل الدالة اللوغارتمية! | "؟" marks; an «ln» key unlocks the box: 3. Chip «ln = مفتاح الأسّ» |
| 8.9 – 12.9 | شوف، الدالة الأسية eˣ ترفع العدد للأسّ | Machine eˣ: 3 → 20.09 |
| 12.9 – 17.1 | بصح الدالة اللوغارتمية ln(x) تدير العكس! | Machine ln, running backwards: 20.09 → 3 |
| 17.1 – 24.5 | يعني مثلاً ln(e³)=3، بمعنى أنها ترجعنا للأسّ اللي بدينا بيه | Card ln(e³)=3, then a loop arrow back to 3 and ln(eˣ)=x |
| 24.5 – 29.3 | بصح باش تخدم مع الدالة هذي، لازم تعرف 3 قواعد | Three empty rule chips (1, 2, 3) |
| 29.3 – 36.0 | أولاً: لازم x>0، يعني ما نقدروش نحسبو لوغاريتم عدد سالب أو صفر | Graph: x ≤ 0 hatched red, ln(−2) ✕, ln(0) ✕; D = ]0,+∞[; chip 1 fills |
| 36.0 – 44.1 | ثانياً: ln(1)=0. وثالثاً: ln(e)=1 | The ln curve is drawn; points (1,0) and (e,1); chips 2 and 3 fill |
| 44.1 – 50.3 | وزيد، الدالة اللوغارتمية متزايدة تماماً على مجال تعريفها. علاش؟ | A point climbs the curve; tag «متزايدة تماماً على ]0,+∞[» |
| 50.3 – 59.5 | لأن مشتقتها (ln x)′=1/x، وبما أن x موجب، المشتقة ديما موجبة! | Sliding tangent, slope triangle, pills x and 1/x turn green |
| 59.5 – 68.8 | إذن ما تحفظش القواعد برك، افهم العلاقة بين الدالة الأسية واللوغارتمية… | Mirror: y = x, eˣ and ln x, a symmetric pair of points; e^{ln x}=x, ln(eˣ)=x |
| 68.8 – 75.0 | نجربو واش فهمت: شحال تساوي ln(e⁵)؟ | Quiz card: 5, e⁵, 1, 0 (correct answer: 5) |

**Pinned comment:** الجواب: 5 ✅ لأن ln و e يلغيو بعضاهم: ln(eˣ)=x. لي جاوب صح يكتب "BAC 2027" 🔥

**Caption:** المفتاح اللي يفتح الأسّ 🔑 الدالة اللوغاريتمية في دقيقة | #bac #bac2027 #الباك #رياضيات #اللوغاريتم #bacalgerie
