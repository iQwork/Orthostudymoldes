const TOPIC_STUDIOS = {
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-study-models-intro",
    imageUrl: "./src/assets/images/study_models_intro_1796857224037.jpg",
    supportsXray: false,
    imageAlt: "Three-dimensional orthodontic white plaster study models separated and occluded showing teeth, soft tissues, occlusion, and three dimensions",
    hudTitleAr: "تعريف قوالب الدراسة التقويمية والأبعاد الثلاثة",
    hudBadgeEn: "Plaster Reproductions · 3D Occlusion",
    interactiveParam: {
      labelAr: "مقياس استعراض الأبعاد الثلاثة والإطباق (3D Axis):",
      minLabel: "إطباق مدمج 0%",
      maxLabel: "فحص 3D مفتوح 100%",
      defaultVal: 45,
      formatReadout: (v) =>
        v < 35
          ? { text: `الوضع التمهيدي للنسخ الجبسي (${Math.round(v)}%)`, tone: "info" }
          : v <= 75
          ? { text: `دراسة الإطباق بـ 3D متوازنة (${Math.round(v)}%) ✓`, tone: "ok" }
          : { text: `توسيع معاينة الأبعاد الثلاثة (${Math.round(v)}%)`, tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.41, y: 0.5 },
      p1: { x: 0.59, y: 0.5 },
      handleLabel: "اسحب فحص الإطباق ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "نسخ جبسية دقيقة للأسنان",
        titleEn: "Accurate Plaster Reproductions",
        descIq: "قوالب الدراسة هي نسخ جبسية دقيقة جداً (accurate plaster reproductions) تنقل شكل كل سن وحدبته كما هي بفم المريض.",
        syncKeywords: ["accurate plaster reproductions"],
        posPct: { x: 18, y: 26 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "الأنسجة الرخوة المحيطة",
        titleEn: "Surrounding Soft Tissues",
        descIq: "النسخة الجبسية لا تنقل الأسنان وحدها بل تنقل معها الأنسجة الرخوة المحيطة بالأسنان (surrounding soft tissues) مثل اللثة والمناطق المحيطة بها داخل الفم.",
        syncKeywords: ["surrounding soft tissues"],
        posPct: { x: 18, y: 69 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "دراسة الإطباق (Occlusion)",
        titleEn: "Essential Diagnostic Record · Occlusion",
        descIq: "تُعد قوالب الدراسة سجلاً تشخيصياً أساسياً (essential diagnostic records) يتيح للطبيب فحص إطباق الأسنان العلوية مع السفلية بدقة ووضوح.",
        syncKeywords: ["essential diagnostic records", "occlusion"],
        posPct: { x: 50, y: 49.5 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "الأبعاد الثلاثة الكاملة (3D)",
        titleEn: "Dentition From All Three Dimensions",
        descIq: "تمكننا القوالب من فحص ترتيب الأسنان (dentition) والإطباق من الأبعاد الثلاثة كلها: الطول والعرض والعمق بحرية كاملة على طاولة الفحص.",
        syncKeywords: ["dentition", "three dimensions"],
        posPct: { x: 82, y: 50 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-intro-all",
        labelAr: "1. النظرة الشاملة للقوالب",
        badgeEn: "Study Models Overview",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.42 },
        highlightTargetId: "t3",
        defaultParam: 50,
        seeIq: "كدامك ثلاث وضعيات لقالب جبسي تقويمي: على اليسار الفكين مفصولين فوك وجوا وبالوسط القالبين مطبقين وباليمين لقطة مائلة من الخلف تبين الأبعاد الثلاثة.",
        whyIq: "بالعيادة ما تكدر تقلب راس المريض بسهولة وتشوف كل زوايا الفكين فالقوالب تنطيك نسخة جبسية ثابتة على الميز تفحصها من كل الاتجاهات بأي وقت.",
        tipIq: "قوالب الدراسة هي نسخ جبسية دقيقة للأسنان والأنسجة الرخوة وتعتبر سجلات تشخيصية أساسية.",
        tipEn: "They are accurate plaster reproductions of the teeth and their surrounding soft tissues.",
        drawCue: "overview"
      },
      {
        id: "sc-repro-teeth",
        labelAr: "2. دقة نسخ الأسنان بالجبس",
        badgeEn: "Accurate Plaster Reproductions",
        duration: 8,
        focus: { cx: 0.22, cy: 0.34, scale: 1.48 },
        spotlight: { x: 0.18, y: 0.27, r: 0.22 },
        highlightTargetId: "t1",
        defaultParam: 30,
        seeIq: "الضوء والكاميرا يقربون على الفك العلوي المفصول باليسار حتى تشوف تفاصيل تيجان الأسنان وحدباتها بدقة الجبس الأبيض.",
        whyIq: "أي خطأ أو خشونة بنقل شكل السن يعني قياساتنا التقويمية بالمستقبل راح تطلع غلط لذلك الدقة بنسخ الأسنان شرط أولي.",
        tipIq: "يجب أن تكون قوالب الدراسة نسخاً جبسية دقيقة (accurate plaster reproductions) للأسنان.",
        tipEn: "Accurate plaster reproductions of the teeth.",
        drawCue: "teeth-focus"
      },
      {
        id: "sc-soft-tissues",
        labelAr: "3. نسخ الأنسجة الرخوة المحيطة",
        badgeEn: "Surrounding Soft Tissues",
        duration: 8,
        focus: { cx: 0.22, cy: 0.66, scale: 1.48 },
        spotlight: { x: 0.18, y: 0.68, r: 0.22 },
        highlightTargetId: "t2",
        defaultParam: 38,
        seeIq: "هسه الضوء ينزل للفك السفلي ويبين الأنسجة الرخوة واللثة المحيطة بالأسنان شلون طالعة واضحة بالجبس حول التيجان.",
        whyIq: "نسخ الأنسجة الرخوة المحيطة بدقة يخلي القالب يمثل فم المريض بالكامل مو بس الأسنان ويعطي صورة واضحة لحدود اللثة والمناطق المجاورة.",
        tipIq: "التعريف يشمل الأسنان والأنسجة الرخوة المحيطة بها (teeth and their surrounding soft tissues).",
        tipEn: "Accurate plaster reproductions of the teeth and their surrounding soft tissues.",
        drawCue: "soft-focus"
      },
      {
        id: "sc-diagnostic-record",
        labelAr: "4. السجل التشخيصي الأساسي",
        badgeEn: "Essential Diagnostic Records",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.42 },
        spotlight: { x: 0.5, y: 0.5, r: 0.24 },
        highlightTargetId: "t3",
        defaultParam: 52,
        seeIq: "النور يتركز بالوسط على القالب العلوي والسفلي المطبقين سوية كقطعة تشخيصية موثقة ومهذبة.",
        whyIq: "قالب الدراسة يعتبر واحد من السجلات التشخيصية الأساسية (essential diagnostic records) التي يعتمد عليها طبيب التقويم لفهم حالة المريض قبل وضع خطة العلاج.",
        tipIq: "تعتبر قوالب الدراسة سجلات تشخيصية أساسية (essential diagnostic records) لا غنى عنها في تقويم الأسنان.",
        tipEn: "Study models are essential diagnostic records.",
        drawCue: "record-focus"
      },
      {
        id: "sc-occlusion-line",
        labelAr: "5. دراسة إطباق الفكين (Occlusion)",
        badgeEn: "Study the Occlusion",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.68 },
        spotlight: { x: 0.5, y: 0.5, r: 0.17 },
        highlightTargetId: "t3",
        defaultParam: 60,
        seeIq: "الخط المضيء والعدسة يمشون على طول خط التقاء الأسنان العلوية بالسفلية حتى تشوف تعشيق الإطباق بوضوح.",
        whyIq: "دراسة الإطباق (occlusion) على القالب خارج الفم تخلينا نعاين تلاقي الأسنان العلوية والسفلية بوضوح تام من كل الاتجاهات دون أن تحجبها الشفاه أو اللسان.",
        tipIq: "تساعد قوالب الدراسة على دراسة الـ occlusion بشكل مباشر ودقيق.",
        tipEn: "Which help to study the occlusion and dentition.",
        drawCue: "occlusion-line"
      },
      {
        id: "sc-dentition-check",
        labelAr: "6. دراسة ترتيب الأسنان (Dentition)",
        badgeEn: "Dentition Arrangement",
        duration: 8,
        focus: { cx: 0.34, cy: 0.48, scale: 1.32 },
        spotlight: { x: 0.34, y: 0.46, r: 0.26 },
        highlightTargetId: "t1",
        defaultParam: 68,
        seeIq: "الإضاءة تربط بين القوسين المفتوحين باليسار والقالب المطبق بالوسط حتى تقارن ترتيب كل سن داخل القوس.",
        whyIq: "مفهوم الـ dentition يعني مجمل الأسنان وترتيبها وعلاقتها ببعض داخل القوس وهذا يبان بوضوح من ندمج النظر بين الفكين.",
        tipIq: "السجلات تساعد بدراسة كل من الإطباق (occlusion) وترتيب الأسنان الكامل (dentition).",
        tipEn: "Help to study the occlusion and dentition.",
        drawCue: "dentition-bridge"
      },
      {
        id: "sc-3d-axes",
        labelAr: "7. الفحص بالأبعاد الثلاثة (3D)",
        badgeEn: "All Three Dimensions",
        duration: 8,
        focus: { cx: 0.78, cy: 0.5, scale: 1.48 },
        spotlight: { x: 0.81, y: 0.5, r: 0.24 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "الضوء يروح لليمين ويشوفك القالب بزاوية 3/4 مائلة مع محاور الطول والعرض والعمق المرسومة حواليه.",
        whyIq: "على عكس الصورة الفوتوغرافية والأشعة الثنائية الأبعاد قوالب الدراسة تمنحك فحصاً حقيقياً بـ all three dimensions.",
        tipIq: "القوالب تساعد بدراسة الإطباق والأسنان من الأبعاد الثلاثة كلها (from all three dimensions).",
        tipEn: "Study the occlusion and dentition from all three dimensions.",
        drawCue: "axes-3d"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const pNorm = st.paramVal / 100;
      if (cue === "teeth-focus") {
        h2.drawShockRings(ctx, toPx(0.18, 0.25).x, toPx(0.18, 0.25).y, t, 36, "#38BDF8");
        h2.drawCanvasPill(ctx, toPx(0.18, 0.12).x, toPx(0.18, 0.12).y, "Teeth Reproduction", "#38BDF8");
      } else if (cue === "soft-focus") {
        h2.drawShockRings(ctx, toPx(0.18, 0.69).x, toPx(0.18, 0.69).y, t, 36, "#2DD4BF");
        h2.drawCanvasPill(ctx, toPx(0.18, 0.86).x, toPx(0.18, 0.86).y, "Surrounding Soft Tissues", "#2DD4BF");
      } else if (cue === "occlusion-line") {
        h2.drawFlowTrack(ctx, [toPx(0.38, 0.495), toPx(0.62, 0.495)], t, "#FBBF24", { width: 2.5, pulseCount: 3, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.5, 0.41).x, toPx(0.5, 0.41).y, `Occlusion Plane · ${Math.round(pNorm * 100)}%`, "#FBBF24");
      } else if (cue === "dentition-bridge") {
        h2.drawFlowTrack(ctx, [toPx(0.24, 0.34), toPx(0.42, 0.48)], t, "#38BDF8", { width: 2.2, dashed: true, showTip: true });
        h2.drawFlowTrack(ctx, [toPx(0.24, 0.68), toPx(0.42, 0.54)], t, "#2DD4BF", { width: 2.2, dashed: true, showTip: true });
      } else if (cue === "axes-3d") {
        const origin = toPx(0.81, 0.52);
        const span = 0.08 + pNorm * 0.06;
        h2.drawFlowTrack(ctx, [origin, toPx(0.81 - span, 0.52)], t, "#38BDF8", { width: 2.2, showTip: true });
        h2.drawFlowTrack(ctx, [origin, toPx(0.81, 0.52 - span * 1.4)], t, "#2DD4BF", { width: 2.2, showTip: true });
        h2.drawFlowTrack(ctx, [origin, toPx(0.81 + span * 0.8, 0.52 + span * 0.7)], t, "#A78BFA", { width: 2.2, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.81, 0.25).x, toPx(0.81, 0.25).y, "3 Dimensions (X · Y · Z)", "#A78BFA");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.3, 0.5), toPx(0.7, 0.5)], t, "#38BDF8", { width: 1.8, dashed: true, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.5, 0.24).x, toPx(0.5, 0.24).y, `3D Study · ${Math.round(pNorm * 100)}%`, "#38BDF8");
      }
    }
  },

  "p1-t2": {
    topicId: "p1-t2",
    simId: "p1-ideal-req-1",
    imageUrl: "./src/assets/images/ideal_model_symmetry_1796857224878.jpg",
    supportsXray: false,
    imageAlt: "Top-down symmetrical pentagonal orthodontic plaster study model revealing arch asymmetry beside a glossy marproof bubble-free cast with sharp bevel angles",
    hudTitleAr: "المتطلبات المثالية لقوالب الدراسة (1 إلى 4)",
    hudBadgeEn: "Symmetrical Base · Glossy Marproof · Sharp Angles",
    interactiveParam: {
      labelAr: "مؤشر دقة التناظر وجودة الإنهاء السطحي:",
      minLabel: "قاعدة مائلة 0%",
      maxLabel: "تناظر ولمعان مثالي 100%",
      defaultVal: 85,
      formatReadout: (v) =>
        v < 45
          ? { text: `خلل تناظر أو خشونة سطح (${Math.round(v)}%) ⚠️`, tone: "warn" }
          : v <= 75
          ? { text: `تناظر مقبول قيد الإنهاء (${Math.round(v)}%)`, tone: "info" }
          : { text: `قالب مثالي Glossy & Symmetrical (${Math.round(v)}%) ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.12, y: 0.72 },
      p1: { x: 0.39, y: 0.72 },
      handleLabel: "اسحب خط التناظر ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "قاعدة متناظرة مريحة للعين",
        titleEn: "Symmetrical & Pleasing to the Eye",
        descIq: "القاعدة الحجرية تنقص بتناظر هندسي تام بين اليمين واليسار (symmetrical and pleasing to the eye) حتى تصير مرجعاً بصرياً مضبوطاً.",
        syncKeywords: ["symmetrical", "pleasing to the eye"],
        posPct: { x: 25.5, y: 15 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "كشف القوس غير المتناظر",
        titleEn: "Asymmetrical Arch Form Recognized",
        descIq: "من تكون القاعدة متناظرة أي انحراف أو عدم تناظر بشكل قوس الأسنان (asymmetrical arch form) ينكشف بعينك فوراً بمجرد المقارنة.",
        syncKeywords: ["asymmetrical arch form", "reproduce"],
        posPct: { x: 25.5, y: 39 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "زوايا حادة عند التقاء القصات",
        titleEn: "Sharp Angles Where Cuts Meet",
        descIq: "الحدود الهندسية للقاعدة لازم تكون ذات زوايا حادة ونظيفة بمكان التقاء القصات (sharp angles where the cuts meet) مو مدورة ومكسورة الحواف.",
        syncKeywords: ["sharp angles", "cuts meet"],
        posPct: { x: 75, y: 20.5 },
        color: "#A78BFA"
      },
      {
        id: "t4",
        labelAr: "إنهاء لامع وخالي من الفقاعات",
        titleEn: "Glossy Marproof & Bubble-Free Finish",
        descIq: "لازم السطح النهائي يكون لامع ومقاوم للخدش (glossy marproof finish) ونظيف ناعم خالي من فقاعات الهواء (bubble-free surfaces).",
        syncKeywords: ["glossy marproof finish", "bubble-free surfaces"],
        posPct: { x: 71, y: 47 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-req1-4-all",
        labelAr: "1. النظرة الشاملة للمتطلبات (1–4)",
        badgeEn: "Ideal Requirements 1–4 Overview",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.44 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "على اليسار تشوف القالب من فوك بقاعدة خماسية متناظرة تماماً وعلى اليمين لقطة قريبة تبين اللمعان والزوايا الحادة للجبس.",
        whyIq: "قالب الدراسة مو بس نسخة فم المريض بل هو وثيقة سريرية لازم تجمع دقة التشريح وجمالية الهندسة وسلامة السطح.",
        tipIq: "أول 4 متطلبات: دقة النسخ + تناظر القاعدة + لمعان مقاوم للخدش + سطوح نظيفة بلا فقاعات وبزوايا حادة.",
        tipEn: "Accurately reproduce · Symmetrical & pleasing · Glossy marproof · Clean smooth bubble-free with sharp angles.",
        drawCue: "overview"
      },
      {
        id: "sc-reproduce",
        labelAr: "2. شرط 1: دقة نسخ الأسنان واللثة",
        badgeEn: "Point 1 · Accurate Reproduction",
        duration: 8,
        focus: { cx: 0.25, cy: 0.45, scale: 1.48 },
        spotlight: { x: 0.25, y: 0.42, r: 0.23 },
        highlightTargetId: "t2",
        defaultParam: 75,
        seeIq: "الضوء يقرب على قوس الأسنان وحفر الأرحاء وطيات سقف الحنك بالجهة اليسرى حتى يبين وضوح ودقة التفاصيل التشريحية.",
        whyIq: "الطبعة والصب إذا بيهما تشوه أو نقص بتفاصيل الأسنان والأنسجة الرخوة المحيطة يفقد القالب قيمته التشخيصية بالعيادة.",
        tipIq: "المتطلب الأول: لازم القوالب تنسخ الأسنان والأنسجة الرخوة المحيطة بدقة.",
        tipEn: "1. Models should accurately reproduce the teeth and their surrounding soft tissues.",
        drawCue: "reproduce"
      },
      {
        id: "sc-symmetry",
        labelAr: "3. شرط 2أ: التناظر الهندسي للقاعدة",
        badgeEn: "Point 2 · Symmetrical & Pleasing",
        duration: 8,
        focus: { cx: 0.25, cy: 0.48, scale: 1.38 },
        spotlight: { x: 0.25, y: 0.48, r: 0.28 },
        highlightTargetId: "t1",
        defaultParam: 90,
        seeIq: "خط المنتصف المتناظر يقسم القاعدة نصفين متطابقين تماماً والزاوية الأمامية والخلفية متساويتين يمين ويسار.",
        whyIq: "التناظر ينطي منظر مريح وحلو للعين (pleasing to the eye) ويخلي القالب صالحاً للعرض والمتابعة السريرية.",
        tipIq: "المتطلب الثاني: القوالب تنقص بحيث تكون متناظرة ومريحة للعين.",
        tipEn: "2. Models are to be trimmed so that they are symmetrical and pleasing to the eye.",
        drawCue: "symmetry"
      },
      {
        id: "sc-asym-detect",
        labelAr: "4. شرط 2ب: كشف عدم تناظر القوس",
        badgeEn: "Point 2 · Spot Asymmetrical Arch",
        duration: 8,
        focus: { cx: 0.26, cy: 0.42, scale: 1.55 },
        spotlight: { x: 0.26, y: 0.44, r: 0.20 },
        highlightTargetId: "t2",
        defaultParam: 40,
        seeIq: "شوف مقارنة قوس الأسنان الداخلي ويا جدار القاعدة المتناظر: أي ميلان أو ضيق بجهة وحدة يبين فوراً مثل المسطرة.",
        whyIq: "هذا هو السبب العلمي الحقيقي للقص المتناظر: إذا قصيت القاعدة بعوجاج راح تخدع عينك وما تكشف انحراف قوس الأسنان.",
        tipIq: "نقص القوالب بتناظر حتى نقدر نميز ونكشف الـ asymmetrical arch form بسهولة وبسرعة.",
        tipEn: "So that an asymmetrical arch form can be readily recognized.",
        drawCue: "asym-arch"
      },
      {
        id: "sc-marproof",
        labelAr: "5. شرط 3: السطح اللامع المقاوم للخدش",
        badgeEn: "Point 3 · Glossy Marproof Finish",
        duration: 8,
        focus: { cx: 0.74, cy: 0.48, scale: 1.45 },
        spotlight: { x: 0.74, y: 0.48, r: 0.26 },
        highlightTargetId: "t4",
        defaultParam: 92,
        seeIq: "الضوء يلمع على السطح المصقول بالقالب اليمين ليبين النعومة الحريرية والمقاومة للخدش والأوساخ.",
        whyIq: "القالب ينفحص بالإيد والفرجار مراراً وتكراراً طول سنين العلاج فإذا مو marproof راح يتخربش ويتكسر بسهولة.",
        tipIq: "المتطلب الثالث: يجب أن تمتلك القوالب المنجزة إنهاءً لامعاً مقاوماً للخدش (glossy marproof finish).",
        tipEn: "3. The finished models should have a glossy marproof finish.",
        drawCue: "glossy"
      },
      {
        id: "sc-bubble-free",
        labelAr: "6. شرط 4أ: سطح ناعم خالي من الفقاعات",
        badgeEn: "Point 4 · Clean Smooth Bubble-Free",
        duration: 8,
        focus: { cx: 0.72, cy: 0.5, scale: 1.68 },
        spotlight: { x: 0.72, y: 0.5, r: 0.18 },
        highlightTargetId: "t4",
        defaultParam: 80,
        seeIq: "تقريب عالي على التيجان واللثة بالقالب اليمين يثبت خلو السطح تماماً من أي ثقب هواء أو حبة جبس.",
        whyIq: "الفقاعات على سطوح الأسنان تمنع الإطباق الدقيق وتخرب قياسات عرض الأسنان بالفرجار.",
        tipIq: "المتطلب الرابع: سطوح نظيفة وناعمة وخالية من الفقاعات (clean smooth bubble-free surfaces).",
        tipEn: "4. Models are to have clean, smooth, bubble-free surfaces.",
        drawCue: "bubble-free"
      },
      {
        id: "sc-sharp-angles",
        labelAr: "7. شرط 4ب: زوايا حادة عند التقاء القصات",
        badgeEn: "Point 4 · Sharp Angles at Cuts",
        duration: 8,
        focus: { cx: 0.74, cy: 0.25, scale: 1.65 },
        spotlight: { x: 0.74, y: 0.22, r: 0.18 },
        highlightTargetId: "t3",
        defaultParam: 88,
        seeIq: "قوس الزاوية يوضح التقاء الجدار الأمامي مع الجدار الجانبي للقاعدة بخط مستقيم وزاوية حادة واضحة تماماً دون أي كسر بالحافة.",
        whyIq: "إذا كانت الزوايا مدورة أو مكسورة عند التقاء القصات يضيع الشكل الهندسي الواضح للقالب ويبدو غير مهذب بدقة.",
        tipIq: "لازم تنتهي القصات بزوايا حادة مضبوطة بمكان التقاء القصات (sharp angles where the cuts meet).",
        tipEn: "With sharp angles where the cuts meet.",
        drawCue: "sharp-angle"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const pNorm = st.paramVal / 100;
      if (cue === "symmetry") {
        h2.drawFixedGuide(ctx, toPx(0.255, 0.1), toPx(0.255, 0.82), "Symmetry Midline", "#38BDF8", true);
        h2.drawFlowTrack(ctx, [toPx(0.08, 0.58), toPx(0.255, 0.14), toPx(0.43, 0.58)], t, "#2DD4BF", { width: 2, showTip: true });
      } else if (cue === "asym-arch") {
        const shift = (1 - pNorm) * 0.04;
        h2.drawFixedGuide(ctx, toPx(0.255, 0.12), toPx(0.255, 0.78), "Base Centerline", "#38BDF8", true);
        h2.drawFixedGuide(ctx, toPx(0.14 + shift, 0.44), toPx(0.37, 0.44), pNorm < 0.6 ? "Asymmetry Detected!" : "Arch Check", "#FBBF24", false);
        const asymPt = toPx(0.34, 0.4);
        h2.drawShockRings(ctx, asymPt.x, asymPt.y, t, 28, "#FBBF24");
      } else if (cue === "sharp-angle") {
        const vertex = toPx(0.752, 0.21);
        h2.drawFixedAngleArc(ctx, vertex, Math.PI * 0.08, Math.PI * 0.85, 28 + pNorm * 8, "Sharp Angle", "#A78BFA");
        h2.drawShockRings(ctx, vertex.x, vertex.y, t, 24, "#A78BFA");
      } else if (cue === "glossy" || cue === "bubble-free") {
        h2.drawFlowTrack(ctx, [toPx(0.56, 0.34), toPx(0.92, 0.56)], t, "#2DD4BF", { width: 2.2, reciprocate: true, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.74, 0.32).x, toPx(0.74, 0.32).y, "Glossy Marproof · Bubble-Free", "#2DD4BF");
      } else {
        h2.drawFixedGuide(ctx, toPx(0.255, 0.14), toPx(0.255, 0.78), `Quality ${Math.round(pNorm * 100)}%`, "#38BDF8", true);
        h2.drawShockRings(ctx, toPx(0.752, 0.21).x, toPx(0.752, 0.21).y, t, 22, "#A78BFA");
      }
    }
  },

  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-req-proportions",
    imageUrl: "./src/assets/images/vertical_model_proportions_1796857226560.jpg",
    supportsXray: false,
    imageAlt: "Orthodontic plaster study models sitting upright on their trimmed backs on the left and showing 1/3 artistic base and 2/3 anatomic portion vertical proportions on the right",
    hudTitleAr: "المتطلبات (5–6) ونسب القالب العمودية (1/3 و 2/3)",
    hudBadgeEn: "Set on Backs · 1/3 Artistic Base · 2/3 Anatomic",
    interactiveParam: {
      labelAr: "مقياس نسبة القاعدة إلى الجزء التشريحي (1/3 Base : 2/3 Anatomic):",
      minLabel: "قاعدة رفيعة جداً",
      maxLabel: "نسبة مثالية 1/3 : 2/3",
      defaultVal: 80,
      formatReadout: (v) =>
        v < 50
          ? { text: `خلل بالنسبة العمودية (${Math.round(v)}%) ⚠️`, tone: "warn" }
          : v < 75
          ? { text: `اقتراب من التناسب القياسي (${Math.round(v)}%)`, tone: "info" }
          : { text: `تناسب مثالي 1/3 قاعدة : 2/3 تشريحي ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.75, y: 0.19 },
      p1: { x: 0.75, y: 0.43 },
      handleLabel: "اسحب حد القاعدة ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الوقوف على الظهر وإظهار الإطباق",
        titleEn: "Setting Models on Their Backs",
        descIq: "لازم تنقص السطوح الخلفية بدقة بحيث مجرد ما تكعد القالبين على ظهرهم (on their backs) يطبقون ويظهر الـ dental occlusion فوراً.",
        syncKeywords: ["dental occlusion", "on their backs"],
        posPct: { x: 25, y: 50 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "القاعدة الفنية العلوية (1/3)",
        titleEn: "Upper Artistic Base (1/3)",
        descIq: "بالرسم الجانبي القياسي تمثل القاعدة الفنية العلوية (Upper artistic base) ثلث (1/3) ارتفاع القالب العلوي الكلي.",
        syncKeywords: ["Upper artistic base", "measurements and angles"],
        posPct: { x: 75, y: 24 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الجزء التشريحي العلوي (2/3)",
        titleEn: "Upper Anatomic Portion (2/3)",
        descIq: "يمثل الجزء التشريحي العلوي (Upper anatomic portion) ثلثين (2/3) من القالب العلوي ويحوي الأسنان واللثة.",
        syncKeywords: ["Upper anatomic portion"],
        posPct: { x: 75, y: 40 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "مستوى الإطباق (Occlusal Plane)",
        titleEn: "Occlusal Plane Boundary",
        descIq: "الخط الأفقي بالمنتصف هو الـ Occlusal Plane اللي تفصل وتجمع سطوح العض للأسنان العلوية والسفلية.",
        syncKeywords: ["Occlusal Plane", "dental occlusion"],
        posPct: { x: 76, y: 51 },
        color: "#FB7185"
      },
      {
        id: "t5",
        labelAr: "السفلي: 2/3 تشريحي و 1/3 قاعدة",
        titleEn: "Lower Anatomic (2/3) & Artistic Base (1/3)",
        descIq: "القالب السفلي نفس التقسيم تماماً: ثلثين بالاعلى للـ Lower anatomic portion وثلث بالاسفل للـ Lower artistic base.",
        syncKeywords: ["Lower anatomic portion", "Lower artistic base"],
        posPct: { x: 75, y: 78 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-prop-all",
        labelAr: "1. النظرة الشاملة للنسب والوقوف",
        badgeEn: "Backs Stability & Vertical Proportions",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.44 },
        highlightTargetId: "t1",
        defaultParam: 80,
        seeIq: "على اليسار القالبين واكفين بثبات على ظهرهم المقصصوص وباليمين المنظر الجانبي يقسم الارتفاع العمودي لخمس مناطق واضحة.",
        whyIq: "الهدف إن القالب ما يكون شكله عشوائي بل ينفذ زوايا وقياسات ثابتة ويحافظ على علاقة الإطباق من توكفه على الميز.",
        tipIq: "شرط القص: تكرار القياسات والزوايا وإظهار الإطباق عند وضع القوالب على ظهورها وبنسبة 1/3 قاعدة إلى 2/3 تشريحي.",
        tipEn: "Replicate measurements and angles · Dental occlusion shows by setting models on their backs.",
        drawCue: "overview"
      },
      {
        id: "sc-angles-rep",
        labelAr: "2. شرط 5: القياسات والزوايا المقررة",
        badgeEn: "Point 5 · Measurements & Angles",
        duration: 8,
        focus: { cx: 0.25, cy: 0.5, scale: 1.38 },
        spotlight: { x: 0.25, y: 0.5, r: 0.26 },
        highlightTargetId: "t1",
        defaultParam: 78,
        seeIq: "خطوط التوجيه تحيط بالقالب اليسار وتبين تساوي الجوانب والزوايا الهندسية المقررة للقص.",
        whyIq: "الالتزام بالقياسات والزوايا يخلي كل قوالب العيادة متناسقة ويسهل مقارنتها قبل وبعد العلاج.",
        tipIq: "النقطة 5: يجب قص القوالب بحيث تطابق القياسات والزوايا المقترحة للقص.",
        tipEn: "5. Models are to be trimmed such that they replicate the measurements and angles proposed for trimming them.",
        drawCue: "angles"
      },
      {
        id: "sc-on-backs",
        labelAr: "3. شرط 6: وضع القوالب على ظهورها",
        badgeEn: "Point 6 · Setting Models on Their Backs",
        duration: 8,
        focus: { cx: 0.4, cy: 0.52, scale: 1.38 },
        spotlight: { x: 0.38, y: 0.52, r: 0.28 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "الضوء يركز على السطح الخلفي المستقيم (back surface) اللي يوكف عليه القالب العلوي والسفلي سوية بدون ما يهتز الإطباق.",
        whyIq: "إذا جان ظهر القالب العلوي ما ماشي ويا ظهر القالب السفلي بس تترك القالب على الطاولة راح يتخربط الإطباق أو يوقع واحد منهم.",
        tipIq: "نقطة امتحان أساسية: يظهر إطباق الأسنان (dental occlusion) عند وضع القوالب على ظهورها (setting the models on their backs).",
        tipEn: "6. Dental occlusion shows by setting the models on their backs.",
        drawCue: "backs"
      },
      {
        id: "sc-upper-base",
        labelAr: "4. المخطط: القاعدة العلوية (1/3)",
        badgeEn: "Upper Artistic Base · 1/3",
        duration: 8,
        focus: { cx: 0.75, cy: 0.26, scale: 1.55 },
        spotlight: { x: 0.75, y: 0.24, r: 0.19 },
        highlightTargetId: "t2",
        defaultParam: 82,
        seeIq: "المنطقة الفوك من القالب الجانبي تمثل القاعدة الفنية العلوية فقط وتأخذ ثلث الارتفاع العلوي (1/3).",
        whyIq: "ما يصير تقص القاعدة أسمك من الثلث لأنها تصير ثقيلة وبشعة ولا رفيعة كلش حتى لا تنكسر.",
        tipIq: "القسم العلوي الفوك بالرسم الجانبي: Upper artistic base = 1/3.",
        tipEn: "Upper artistic base: 1/3.",
        drawCue: "zone-upper-base"
      },
      {
        id: "sc-upper-anat",
        labelAr: "5. المخطط: الجزء التشريحي العلوي (2/3)",
        badgeEn: "Upper Anatomic Portion · 2/3",
        duration: 8,
        focus: { cx: 0.75, cy: 0.42, scale: 1.52 },
        spotlight: { x: 0.75, y: 0.41, r: 0.20 },
        highlightTargetId: "t3",
        defaultParam: 82,
        seeIq: "المصباح ينزل مباشرة للأسنان العلوية واللثة اللي تمثل ثلثين (2/3) من القالب العلوي.",
        whyIq: "هذا الجزء يحمل كامل تفاصيل الأسنان واللثة لذلك ياخذ الحصة الأكبر (2/3) مقارنة بالقاعدة (1/3).",
        tipIq: "الجزء التشريحي العلوي (Upper anatomic portion) ياخذ نسبة 2/3 من الفك العلوي.",
        tipEn: "Upper anatomic portion: 2/3.",
        drawCue: "zone-upper-anat"
      },
      {
        id: "sc-occlusal-plane",
        labelAr: "6. المخطط: خط مستوى الإطباق",
        badgeEn: "Occlusal Plane Divider",
        duration: 8,
        focus: { cx: 0.75, cy: 0.51, scale: 1.65 },
        spotlight: { x: 0.75, y: 0.51, r: 0.16 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "الخط الوردي المضيء يمر بالضبط بين سطوح المضغ العلوية والسفلية بمستوى الـ Occlusal Plane.",
        whyIq: "مستوى الإطباق هو الخط المرجعي اللي نوزن عليه القاعدتين الفوك والجوا بحيث يكونان موازيتين إله تقريباً.",
        tipIq: "يفصل الـ Occlusal Plane بين الجزء التشريحي العلوي (2/3) والجزء التشريحي السفلي (2/3).",
        tipEn: "Occlusal Plane separates upper anatomic (2/3) and lower anatomic (2/3).",
        drawCue: "zone-occlusal"
      },
      {
        id: "sc-lower-zones",
        labelAr: "7. المخطط: السفلي (2/3 تشريحي + 1/3 قاعدة)",
        badgeEn: "Lower 2/3 Anatomic & 1/3 Base",
        duration: 8,
        focus: { cx: 0.75, cy: 0.71, scale: 1.48 },
        spotlight: { x: 0.75, y: 0.71, r: 0.22 },
        highlightTargetId: "t5",
        defaultParam: 82,
        seeIq: "التركيز ينزل على الفك السفلي: ثلثين للأسنان واللثة السفلية (2/3) وثلث بالاسفل للقاعدة الحجرية السفلية (1/3).",
        whyIq: "تطابق النسب بين الفك العلوي والسفلي (1/3 + 2/3 ثم Occlusal Plane ثم 2/3 + 1/3) هو اللي ينطي القالب المظهر القياسي المتوازن.",
        tipIq: "تسلسل الرسم الجانبي الكامل: 1/3 Upper base ثم 2/3 Upper anatomic ثم Occlusal Plane ثم 2/3 Lower anatomic ثم 1/3 Lower base.",
        tipEn: "Upper artistic base: 1/3 · Upper anatomic: 2/3 · Occlusal Plane · Lower anatomic: 2/3 · Lower artistic base: 1/3.",
        drawCue: "zone-lower"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const pNorm = st.paramVal / 100;
      const splitU = 0.28 + (1 - pNorm) * 0.07;
      h2.drawFixedGuide(ctx, toPx(0.60, 0.51), toPx(0.93, 0.51), "Occlusal Plane", "#FB7185", false);
      if (cue === "backs" || cue === "angles") {
        h2.drawFlowTrack(ctx, [toPx(0.58, 0.2), toPx(0.58, 0.84)], t, "#38BDF8", { width: 2.6, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.51, 0.51).x, toPx(0.51, 0.51).y, "Flush Backs Line", "#38BDF8");
      } else if (cue === "zone-upper-base") {
        h2.drawFixedGuide(ctx, toPx(0.94, 0.18), toPx(0.94, splitU), "Upper Base 1/3", "#FBBF24", false);
        h2.drawShockRings(ctx, toPx(0.75, 0.24).x, toPx(0.75, 0.24).y, t, 26, "#FBBF24");
      } else if (cue === "zone-upper-anat") {
        h2.drawFixedGuide(ctx, toPx(0.94, splitU), toPx(0.94, 0.51), "Upper Anatomic 2/3", "#2DD4BF", false);
      } else if (cue === "zone-occlusal") {
        h2.drawFlowTrack(ctx, [toPx(0.60, 0.51), toPx(0.93, 0.51)], t, "#FB7185", { width: 2.8, pulseCount: 3, showTip: true });
      } else if (cue === "zone-lower") {
        h2.drawFixedGuide(ctx, toPx(0.94, 0.51), toPx(0.94, 0.71), "Lower Anatomic 2/3", "#2DD4BF", false);
        h2.drawFixedGuide(ctx, toPx(0.94, 0.71), toPx(0.94, 0.84), "Lower Base 1/3", "#A78BFA", false);
      } else {
        h2.drawFixedGuide(ctx, toPx(0.95, 0.18), toPx(0.95, 0.31), "1/3", "#FBBF24", false);
        h2.drawFixedGuide(ctx, toPx(0.95, 0.31), toPx(0.95, 0.51), "2/3", "#2DD4BF", false);
        h2.drawFixedGuide(ctx, toPx(0.95, 0.51), toPx(0.95, 0.71), "2/3", "#2DD4BF", false);
        h2.drawFixedGuide(ctx, toPx(0.95, 0.71), toPx(0.95, 0.84), "1/3", "#A78BFA", false);
      }
    }
  },

  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-benefits",
    imageUrl: "./src/assets/images/lingual_occlusion_comparison_1796857227315.jpg",
    supportsXray: false,
    imageAlt: "Posterior lingual view of occluded orthodontic study models beside initial malocclusion and post-treatment aligned comparison casts",
    hudTitleAr: "لماذا نصنع قوالب الدراسة؟ (الفوائد الثمانية)",
    hudBadgeEn: "Only 3D Record · Lingual Aspect · Medicolegal",
    interactiveParam: {
      labelAr: "مؤشر المقارنة السريرية الزمنية (قبل العلاج ← بعد العلاج):",
      minLabel: "بداية العلاج (Start)",
      maxLabel: "نهاية ومتابعة (Post-Tx)",
      defaultVal: 50,
      formatReadout: (v) =>
        v < 35
          ? { text: `توثيق الحالة الأولية والـ Medicolegal (${Math.round(v)}%)`, tone: "warn" }
          : v <= 70
          ? { text: `مراقبة حركة الأسنان وتحفيز المريض (${Math.round(v)}%)`, tone: "info" }
          : { text: `مقارنة ما بعد العلاج والمتابعة (${Math.round(v)}%) ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.52, y: 0.76 },
      p1: { x: 0.88, y: 0.76 },
      handleLabel: "اسحب الزمن العلاجي ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "رؤية الإطباق من الجهة اللسانية",
        titleEn: "Lingual Aspect Visualization (3D)",
        descIq: "القوالب هي السجل 3D الوحيد (only three dimensional records) وتخلينا نشوف الإطباق من جهة اللسان (lingual aspect) اللي مستحيل نشوفها بالفم.",
        syncKeywords: ["three dimensional records", "lingual aspect"],
        posPct: { x: 22.5, y: 40 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "سجل دائم للاعتبارات القانونية",
        titleEn: "Intermaxillary & Medicolegal Record",
        descIq: "توفر سجل دائم لـ intermaxillary relationships والإطباق عند بداية العلاج وهذا ضروري لـ medicolegal considerations.",
        syncKeywords: ["intermaxillary relationships", "medicolegal considerations"],
        posPct: { x: 56.5, y: 50 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "مراقبة الحركة وتحفيز المريض",
        titleEn: "Monitor Tooth Movement & Motivate Patient",
        descIq: "وسيلة بصرية للطبيب لمتابعة التغيرات أثناء tooth movement وتساعد لتحفيز المريض وتذكير الأهل بحالة البداية.",
        syncKeywords: ["tooth movement", "motivate the patient"],
        posPct: { x: 63, y: 47 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "المقارنة النهائية ونقل المريض",
        titleEn: "End Comparison · Post-Treatment · Transfer",
        descIq: "نحتاجها للمقارنة بنهاية العلاج وكمرجع لـ post-treatment changes وأيضاً كسجل مهم إذا انتقل المريض لـ another clinician.",
        syncKeywords: ["post-treatment changes", "transferred to another clinician"],
        posPct: { x: 83, y: 51 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-ben-1",
        labelAr: "1. السجل الثلاثي الأبعاد الوحيد",
        badgeEn: "Benefit 1 · Only 3D Records",
        duration: 8,
        focus: { cx: 0.25, cy: 0.5, scale: 1.25 },
        spotlight: { x: 0.22, y: 0.5, r: 0.28 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "على اليسار القالب ينفتح كدامك من زاوية ثلاثية الأبعاد كاملة تقدر تشوفها وتقيسها من أي اتجاه.",
        whyIq: "الصور والأشعة التقليدية مسطحة 2D بس القوالب الجبسية هي السجلات ثلاثية الأبعاد الوحيدة لتخطيط العلاج.",
        tipIq: "الفائدة 1: لا تقدر بثمن بتخطيط العلاج لأنها الـ only three dimensional records لأسنان المريض.",
        tipEn: "1. Invaluable in planning treatment, as they are the only three dimensional records of the patient's dentition.",
        drawCue: "3d-only"
      },
      {
        id: "sc-ben-2",
        labelAr: "2. رؤية الإطباق من الجهة اللسانية",
        badgeEn: "Benefit 2 · Lingual Aspect View",
        duration: 8,
        focus: { cx: 0.23, cy: 0.44, scale: 1.55 },
        spotlight: { x: 0.22, y: 0.45, r: 0.21 },
        highlightTargetId: "t1",
        defaultParam: 35,
        seeIq: "الضوء يدخل جوا قبة الحنك حتى تشوف شلون الحدبات اللسانية تطبق من الخلف من جهة اللسان.",
        whyIq: "داخل فم المريض اللسان يسد الرؤية تماماً لما يطبق المريض فالمكان الوحيد لرؤية الـ lingual aspect هو القوالب.",
        tipIq: "الفائدة 2: يمكن رؤية الإطباق من الجهة اللسانية (from the lingual aspect).",
        tipEn: "2. Occlusion can be visualized from the lingual aspect.",
        drawCue: "lingual"
      },
      {
        id: "sc-ben-3",
        labelAr: "3. سجل دائم واعتبارات قانونية",
        badgeEn: "Benefit 3 · Medicolegal Considerations",
        duration: 8,
        focus: { cx: 0.56, cy: 0.5, scale: 1.48 },
        spotlight: { x: 0.57, y: 0.5, r: 0.20 },
        highlightTargetId: "t2",
        defaultParam: 15,
        seeIq: "القالب الوسطي يوثق بدقة سوء الإطباق وعلاقة الفكين ببداية العلاج قبل لمس أي سن.",
        whyIq: "توثيق الـ intermaxillary relationships والإطباق ببداية العلاج يحمي الطبيب والمريض قانونياً (medicolegal considerations).",
        tipIq: "الفائدة 3: سجل دائم للعلاقة بين الفكين والإطباق ببداية العلاج للاعتبارات الطبية القانونية.",
        tipEn: "3. Permanent record of intermaxillary relationships & occlusion at start; necessary for medicolegal considerations.",
        drawCue: "medicolegal"
      },
      {
        id: "sc-ben-4",
        labelAr: "4. مراقبة التغيرات وحركة الأسنان",
        badgeEn: "Benefit 4 · Visual Aid for Dentist",
        duration: 8,
        focus: { cx: 0.69, cy: 0.5, scale: 1.32 },
        spotlight: { x: 0.69, y: 0.5, r: 0.27 },
        highlightTargetId: "t3",
        defaultParam: 48,
        seeIq: "الأسهم المتحركة توضح المسافة اللي تحركها الناب والأسنان الأمامية بين قالب البداية والقالب اللاحق.",
        whyIq: "القالب يعتبر وسيلة مساعدة بصرية للطبيب حتى يراقب ويقارن التغيرات الحاصلة أثناء tooth movement.",
        tipIq: "الفائدة 4: وسيلة مساعدة بصرية لطبيب الأسنان لمراقبة التغيرات أثناء حركة الأسنان.",
        tipEn: "4. Visual aid for the dentist as he/she monitors changes taking place during tooth movement.",
        drawCue: "movement"
      },
      {
        id: "sc-ben-5",
        labelAr: "5. تحفيز المريض برؤية التقدم",
        badgeEn: "Benefit 5 · Motivate the Patient",
        duration: 8,
        focus: { cx: 0.72, cy: 0.5, scale: 1.35 },
        spotlight: { x: 0.73, y: 0.5, r: 0.26 },
        highlightTargetId: "t3",
        defaultParam: 65,
        seeIq: "المقارنة كدام المريض تبرهن شلون تحول القوس المزدحم بالوسط إلى القوس المرتب باليمين.",
        whyIq: "التقويم يطول أشهر وسنين فالمريض يتحفز ويلتزم أكثر من يشوف بعينه تطور أسنانه.",
        tipIq: "الفائدة 5: تساعد على تحفيز المريض (motivate the patient) عبر مشاهدة تقدم العلاج.",
        tipEn: "5. Help motivate the patient, as the patient can visualize the treatment progress.",
        drawCue: "motivate"
      },
      {
        id: "sc-ben-6",
        labelAr: "6. المقارنة بنهاية العلاج والمتابعة",
        badgeEn: "Benefit 6 · Post-Treatment Changes",
        duration: 8,
        focus: { cx: 0.83, cy: 0.5, scale: 1.48 },
        spotlight: { x: 0.83, y: 0.5, r: 0.20 },
        highlightTargetId: "t4",
        defaultParam: 90,
        seeIq: "المصباح ينور القالب النهائي المرتب على اليمين اللي يصير مرجع نقيس بيه ثبات النتيجة بالسنوات الجاية.",
        whyIq: "بعد ما نشيل التقويم ممكن يصير تحرك بسيط بالأسنان فالقالب النهائي يكشف أي post-treatment changes.",
        tipIq: "الفائدة 6: نحتاجها للمقارنة بنهاية العلاج وتعمل كمرجع للتغييرات بعد العلاج.",
        tipEn: "6. Needed for comparison at the end of treatment and act as a reference for post-treatment changes.",
        drawCue: "post-tx"
      },
      {
        id: "sc-ben-7",
        labelAr: "7. تذكير الأهل والمريض بالبداية",
        badgeEn: "Benefit 7 · Parent & Patient Reminder",
        duration: 8,
        focus: { cx: 0.58, cy: 0.5, scale: 1.45 },
        spotlight: { x: 0.57, y: 0.5, r: 0.20 },
        highlightTargetId: "t2",
        defaultParam: 20,
        seeIq: "التركيز يرجع على القالب الأولي المزدحم اللي نطلعه للأهل حتى نذكرهم بحالة البداية الصعبة.",
        whyIq: "أحياناً الأهل والمريض ينسون شلون جانت الأسنان مخربطة قبل العلاج ويتصورون النتيجة طبيعية بلا تعب فالقالب يذكرهم.",
        tipIq: "الفائدة 7: تعمل كتذكير للأهل والمريض بالحالة الموجودة عند بدء العلاج.",
        tipEn: "7. Serve as a reminder for the parent and the patient of the condition present at the start of treatment.",
        drawCue: "reminder"
      },
      {
        id: "sc-ben-8",
        labelAr: "8. سجل مهم عند انتقال المريض لطبيب آخر",
        badgeEn: "Benefit 8 · Transfer to Another Clinician",
        duration: 8,
        focus: { cx: 0.7, cy: 0.5, scale: 1.25 },
        spotlight: { x: 0.7, y: 0.5, r: 0.30 },
        highlightTargetId: "t4",
        defaultParam: 78,
        seeIq: "سجل القوالب المزدوج ينقل كل تفاصيل الحالة الأولية والحالية كاملة لأي طبيب تقويم جديد.",
        whyIq: "إذا سافر المريض أو انتقل لطبيب آخر فالقوالب تنقل الخطة التشخيصية الدقيقة للطبيب المستلم بدون تخمين.",
        tipIq: "الفائدة 8: إذا اضطر المريض للانتقال لطبيب آخر فقوالب الدراسة تعتبر سجلاً مهماً لنقل الحالة.",
        tipEn: "8. In case the patient has to be transferred to another clinician, study models are an important record.",
        drawCue: "transfer"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const pNorm = st.paramVal / 100;
      if (cue === "3d-only" || cue === "lingual") {
        h2.drawShockRings(ctx, toPx(0.225, 0.42).x, toPx(0.225, 0.42).y, t, 34, "#2DD4BF");
        h2.drawFlowTrack(ctx, [toPx(0.14, 0.38), toPx(0.225, 0.48), toPx(0.31, 0.38)], t, "#38BDF8", { width: 2.2, showTip: true });
      } else if (cue === "medicolegal" || cue === "reminder") {
        h2.drawShockRings(ctx, toPx(0.625, 0.48).x, toPx(0.625, 0.48).y, t, 28, "#FBBF24");
        h2.drawCanvasPill(ctx, toPx(0.57, 0.28).x, toPx(0.57, 0.28).y, "Initial Start Record", "#FBBF24");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.57, 0.5), toPx(0.83, 0.5)], t, "#2DD4BF", { width: 2.6, pulseCount: 3, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.7, 0.29).x, toPx(0.7, 0.29).y, `Progress Compare · ${Math.round(pNorm * 100)}%`, "#2DD4BF");
      }
    }
  },

  "p2-t3": {
    topicId: "p2-t3",
    simId: "p2-uses-1",
    imageUrl: "./src/assets/images/arch_form_articulator_1796857228161.jpg",
    supportsXray: false,
    imageAlt: "Dental anatomy and arch form casts on left alongside occluded models mounted in a stainless steel dental articulator on the right",
    hudTitleAr: "استخدامات قوالب الدراسة (النقاط 1 إلى 5)",
    hudBadgeEn: "Anatomy · Intercuspation · Arch Form · Articulators",
    interactiveParam: {
      labelAr: "محاكاة حركة المفصل على جهاز الـ Articulator:",
      minLabel: "إطباق ساكن 0°",
      maxLabel: "حركة فتح وظيفية 25°",
      defaultVal: 35,
      formatReadout: (v) =>
        v < 25
          ? { text: `إطباق مركزي كامل Intercuspation (0°) ✓`, tone: "ok" }
          : v <= 65
          ? { text: `فحص وظيفي على الـ Articulator (${Math.round(v * 0.25)}°)`, tone: "info" }
          : { text: `فتح أقصى لمعاينة الإطباق (${Math.round(v * 0.25)}°)`, tone: "warn" }
    },
    dragGizmo: {
      kind: "arc",
      center: { x: 0.85, y: 0.36 },
      rx: 0.16,
      ry: 0.22,
      startAngle: 2.75,
      spanAngle: 0.72,
      handleLabel: "اسحب ذراع المطابق ↺"
    },
    targets: [
      {
        id: "t1",
        labelAr: "تشريح الأسنان (Dental Anatomy)",
        titleEn: "Assess & Record Dental Anatomy",
        descIq: "الاستخدام الأول هو تقييم وتسجيل التشريح الدقيق للأسنان (dental anatomy) من حدبات وأخاديد وحفر إطباقية.",
        syncKeywords: ["dental anatomy"],
        posPct: { x: 13.5, y: 31 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "شكل قوس الأسنان (Arch Form)",
        titleEn: "Assess & Record Arch Form",
        descIq: "من النظرة الإطباقية العلوية نقيم ونسجل شكل قوس الأسنان (arch form) وهل هو متناسق أم مضيق.",
        syncKeywords: ["arch form"],
        posPct: { x: 21, y: 17 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "تعشيق الحدبات (Intercuspation)",
        titleEn: "Assess & Record Intercuspation",
        descIq: "بالفحص الجانبي نشوف تداخل وتعشيق الحدبات العلوية ويا السفلية بدقة (intercuspation).",
        syncKeywords: ["intercuspation"],
        posPct: { x: 24, y: 71.5 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "منحنيات الإطباق (Curves of Occlusion)",
        titleEn: "Assess Curves of Occlusion",
        descIq: "من الجانب ندرس منحنيات الإطباق الطبيعية (curves of occlusion) التي ترسمها سطوح المضغ من الأمام للخلف.",
        syncKeywords: ["curves of occlusion"],
        posPct: { x: 15.5, y: 70 },
        color: "#FB7185"
      },
      {
        id: "t5",
        labelAr: "التقييم بجهاز الـ Articulators",
        titleEn: "Evaluate with Articulators",
        descIq: "تثبيت القالبين على أجهزة المطابق (with the aid of articulators) يتيح محاكاة حركات الفك وتقييم الإطباق وظيفياً.",
        syncKeywords: ["articulators"],
        posPct: { x: 75, y: 48 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-uses1-all",
        labelAr: "1. النظرة الشاملة للاستخدامات (1–5)",
        badgeEn: "Uses 1–5 Overview",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.44 },
        highlightTargetId: "t5",
        defaultParam: 35,
        seeIq: "على اليسار تشوف فحص قوس الأسنان والتشريح والمنحنيات وعلى اليمين القالبين راكبين على جهاز الـ Articulator المعدني.",
        whyIq: "أول 4 استخدامات تركز على تقييم وتسجيل الوضع التشريحي الساكن والاستخدام الخامس يحاكي حركة الفكين بالـ Articulator.",
        tipIq: "الاستخدامات 1–5: تقييم dental anatomy و intercuspation و arch form و curves of occlusion ثم التقييم على articulators.",
        tipEn: "Assess & record: dental anatomy, intercuspation, arch form, curves of occlusion · Evaluate occlusion with articulators.",
        drawCue: "overview"
      },
      {
        id: "sc-anatomy",
        labelAr: "2. الاستخدام 1: تشريح الأسنان",
        badgeEn: "Use 1 · Dental Anatomy",
        duration: 8,
        focus: { cx: 0.21, cy: 0.28, scale: 1.55 },
        spotlight: { x: 0.21, y: 0.28, r: 0.20 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "الضوء يركز على سطوح المضغ والحدبات والأخاديد بالأرحاء والضواحك حتى نقيم تشريح الأسنان بدقة.",
        whyIq: "فحص تشريح الأسنان (dental anatomy) وتسجيل شكل كل سن وحدباته وأخاديده على القالب يمنح الطبيب صورة دقيقة للوضع الأصلي للأسنان.",
        tipIq: "الاستخدام 1: تقييم وتسجيل تشريح الأسنان (assess and record dental anatomy).",
        tipEn: "1. Assess and record dental anatomy.",
        drawCue: "anatomy"
      },
      {
        id: "sc-arch-form",
        labelAr: "3. الاستخدام 3: شكل قوس الأسنان",
        badgeEn: "Use 3 · Arch Form",
        duration: 8,
        focus: { cx: 0.21, cy: 0.27, scale: 1.45 },
        spotlight: { x: 0.21, y: 0.26, r: 0.23 },
        highlightTargetId: "t2",
        defaultParam: 25,
        seeIq: "القوس السماوي المتصل يمشي فوك حواف الأسنان حتى يحدد شكل قوس الأسنان الكامل.",
        whyIq: "تقييم وتسجيل شكل قوس الأسنان (arch form) يوضح للطبيب مدى استدارة القوس أو ضيقه ويكون مرجعاً أساسياً في تخطيط العلاج.",
        tipIq: "الاستخدام 3: تقييم وتسجيل شكل قوس الأسنان (assess and record arch form).",
        tipEn: "3. Assess and record arch form.",
        drawCue: "arch-form"
      },
      {
        id: "sc-intercuspation",
        labelAr: "4. الاستخدام 2: تعشيق الحدبات",
        badgeEn: "Use 2 · Intercuspation",
        duration: 8,
        focus: { cx: 0.22, cy: 0.72, scale: 1.58 },
        spotlight: { x: 0.22, y: 0.71, r: 0.19 },
        highlightTargetId: "t3",
        defaultParam: 15,
        seeIq: "التركيز ينزل بالأسفل اليسار على تشابك كل حدبة علوية بين سنين سفليين بوضوح من جهة الخد.",
        whyIq: "نستعمل القالب لتقييم وتسجيل دقة تداخل وتعشيق الحدبات العلوية مع السفلية (intercuspation) من كل الجهات الجانبية والأمامية.",
        tipIq: "الاستخدام 2: تقييم وتسجيل تعشيق الأسنان (assess and record intercuspation).",
        tipEn: "2. Assess and record intercuspation.",
        drawCue: "intercuspation"
      },
      {
        id: "sc-curves",
        labelAr: "5. الاستخدام 4: منحنيات الإطباق",
        badgeEn: "Use 4 · Curves of Occlusion",
        duration: 8,
        focus: { cx: 0.21, cy: 0.72, scale: 1.52 },
        spotlight: { x: 0.21, y: 0.72, r: 0.20 },
        highlightTargetId: "t4",
        defaultParam: 25,
        seeIq: "المنحنى المضيء يمشي على قمم الأسنان من القاطع للأرحاء ليبين تقوس الـ curves of occlusion.",
        whyIq: "تقييم وتسجيل منحنيات الإطباق (curves of occlusion) يوضح شكل الانحناء الطبيعي لسطوح الأسنان عند الإطباق مقارنة بالحالة المثالية.",
        tipIq: "الاستخدام 4: تقييم وتسجيل منحنيات الإطباق (assess and record the curves of occlusion).",
        tipEn: "4. Assess and record the curves of occlusion.",
        drawCue: "curves"
      },
      {
        id: "sc-articulator",
        labelAr: "6. الاستخدام 5: جهاز المطابق (Articulator)",
        badgeEn: "Use 5 · Aid of Articulators",
        duration: 8,
        focus: { cx: 0.73, cy: 0.5, scale: 1.35 },
        spotlight: { x: 0.72, y: 0.5, r: 0.28 },
        highlightTargetId: "t5",
        defaultParam: 60,
        seeIq: "الضوء يتسلط على جهاز الـ Articulator المعدني ومفصله النحاسي وقوالب المريض المثبتة بداخله بحلقات الجبس.",
        whyIq: "الـ Articulator ينطينا إمكانية محاكاة حركة المفصل الفكي وفحص التداخلات الإطباقية الوظيفية اللي ما تبين بالمسكة الثابتة.",
        tipIq: "الاستخدام 5: تقييم الإطباق بمساعدة أجهزة المطابق (evaluate occlusion with the aid of articulators).",
        tipEn: "5. Evaluate occlusion with the aid of articulators.",
        drawCue: "articulator"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const pNorm = st.paramVal / 100;
      if (cue === "anatomy") {
        h2.drawShockRings(ctx, toPx(0.135, 0.31).x, toPx(0.135, 0.31).y, t, 30, "#38BDF8");
      } else if (cue === "arch-form") {
        h2.drawFlowTrack(ctx, [toPx(0.11, 0.42), toPx(0.125, 0.24), toPx(0.21, 0.14), toPx(0.295, 0.24), toPx(0.31, 0.42)], t, "#2DD4BF", { width: 2.5, pulseCount: 2, showTip: true });
      } else if (cue === "intercuspation") {
        h2.drawFlowTrack(ctx, [toPx(0.12, 0.72), toPx(0.30, 0.69)], t, "#FBBF24", { width: 2.4, pulseCount: 3, showTip: true });
      } else if (cue === "curves") {
        h2.drawFlowTrack(ctx, [toPx(0.11, 0.69), toPx(0.18, 0.73), toPx(0.25, 0.72), toPx(0.31, 0.69)], t, "#FB7185", { width: 2.6, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.21, 0.83).x, toPx(0.21, 0.83).y, "Curve of Occlusion", "#FB7185");
      } else if (cue === "articulator") {
        const hinge = toPx(0.85, 0.36);
        const deg = Math.round(pNorm * 25);
        h2.drawFixedAngleArc(ctx, hinge, Math.PI * 0.78, Math.PI * (0.78 + 0.18 * (0.2 + pNorm)), 44, `${deg}° Hinge`, "#A78BFA");
        h2.drawShockRings(ctx, hinge.x, hinge.y, t, 28, "#A78BFA");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.34, 0.5), toPx(0.55, 0.5)], t, "#38BDF8", { width: 2, dashed: true, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.72, 0.16).x, toPx(0.72, 0.16).y, `Articulator · ${Math.round(pNorm * 25)}°`, "#A78BFA");
      }
    }
  },

  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-uses-2",
    imageUrl: "./src/assets/images/space_discrepancy_stability_1796857228230.jpg",
    supportsXray: false,
    imageAlt: "Study models demonstrating localized palatal enlargement and arch distortion, stainless orthodontic divider calipers measuring space discrepancy, and three sequential stability casts",
    hudTitleAr: "استخدامات قوالب الدراسة (النقاط 6 إلى 9)",
    hudBadgeEn: "Abnormality · Space Discrepancy · Stability",
    interactiveParam: {
      labelAr: "مقياس فتحة الفرجار لحساب المساحة (Space Discrepancy & Stability):",
      minLabel: "نقص مساحة / قبل العلاج",
      maxLabel: "مساحة كافية / ثبات طويل الأمد",
      defaultVal: 42,
      formatReadout: (v) =>
        v < 38
          ? { text: `عجز مساحة وتضخم / قبل العلاج (${Math.round(v)}%) ⚠️`, tone: "warn" }
          : v <= 72
          ? { text: `حساب متطلبات المساحة بالفرجار (${(4 + v * 0.08).toFixed(1)} mm)`, tone: "info" }
          : { text: `ثبات النتائج بعد سنوات Stability (${Math.round(v)}%) ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.43, y: 0.56 },
      p1: { x: 0.57, y: 0.56 },
      handleLabel: "اسحب فتحة الفرجار ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "تضخم موضعي بالأنسجة",
        titleEn: "Detect Abnormality · Localized Enlargements",
        descIq: "تفيد القوالب في اكتشاف الشذوذات (detect abnormality) مثل التضخمات الموضعية (localized enlargements) أو أي تغير غير طبيعي.",
        syncKeywords: ["Detect abnormality", "localized enlargements"],
        posPct: { x: 21.5, y: 45 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "تشوه شكل قوس الأسنان",
        titleEn: "Distortion of Arch Form",
        descIq: "كما تكشف القوالب بوضوح أي تشوه وانحراف في شكل قوس الأسنان (distortion of arch form) مقارنة بالشكل الطبيعي.",
        syncKeywords: ["distortion of arch form", "Detect abnormality"],
        posPct: { x: 10.5, y: 43 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "حساب متطلبات وتباين المساحة",
        titleEn: "Calculate Space Requirements/Discrepancies",
        descIq: "بالفرجار نقيس التقدم خلال العلاج ونحسب مجموع متطلبات أو فرق المساحة (total space requirements/discrepancies).",
        syncKeywords: ["progress during treatment", "space requirements/discrepancies"],
        posPct: { x: 49.5, y: 54 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "سجلات الثبات بعد عدة سنوات",
        titleEn: "Long-Term Stability Records",
        descIq: "توفر سجلاً قبل العلاج ومباشرة بعده وبعد عدة سنوات (several years following treatment) لدراسة طرق العلاج وثباته (stability).",
        syncKeywords: ["several years following treatment", "stability"],
        posPct: { x: 84, y: 52 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-uses2-all",
        labelAr: "1. النظرة الشاملة للاستخدامات (6–9)",
        badgeEn: "Uses 6–9 Overview",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.45 },
        highlightTargetId: "t3",
        defaultParam: 45,
        seeIq: "باليسار قالب بي تضخم موضعي وتشوه بالقوس وبالوسط الفرجار يقيس المساحة وباليمين ثلاث قوالب متتابعة زمنياً.",
        whyIq: "القالب مو بس للبدء بل يستمر ويانا لاكتشاف التضخمات والتشوهات وحساب المساحة ومراقبة ثبات النتيجة حتى بعد سنين من انتهاء العلاج.",
        tipIq: "الاستخدامات 6–9: قياس التقدم + كشف الشذوذات + حساب متطلبات المساحة + دراسة الثبات بعد سنوات.",
        tipEn: "Measure progress · Detect abnormality · Calculate space discrepancies · Records before, immediately after & years after for stability.",
        drawCue: "overview"
      },
      {
        id: "sc-enlargement",
        labelAr: "2. استخدام 7أ: التضخمات الموضعية",
        badgeEn: "Use 7 · Localized Enlargements",
        duration: 8,
        focus: { cx: 0.21, cy: 0.45, scale: 1.58 },
        spotlight: { x: 0.215, y: 0.45, r: 0.18 },
        highlightTargetId: "t1",
        defaultParam: 18,
        seeIq: "الحلقات الحمراء تحدد المنطقة المنتفخة والمرتفعة بشكل غير طبيعي داخل القالب الأيسر وهي تمثل مثالاً واضحاً على التضخم الموضعي (localized enlargement).",
        whyIq: "توثيق التضخمات الموضعية على القالب يتيح للطبيب اكتشاف هذا الشذوذ بوضوح ومراقبة أي تغير في حجمه وموقعه بدقة بين الزيارات.",
        tipIq: "الاستخدام 7: اكتشاف الشذوذات مثل التضخمات الموضعية (detect abnormality e.g. localized enlargements).",
        tipEn: "7. Detect abnormality, e.g. localized enlargements.",
        drawCue: "enlargement"
      },
      {
        id: "sc-distortion",
        labelAr: "3. استخدام 7ب: تشوه شكل القوس",
        badgeEn: "Use 7 · Distortion of Arch Form",
        duration: 8,
        focus: { cx: 0.18, cy: 0.45, scale: 1.48 },
        spotlight: { x: 0.18, y: 0.45, r: 0.22 },
        highlightTargetId: "t2",
        defaultParam: 24,
        seeIq: "شوف انبعاج قوس الأسنان وانحرافه للداخل بالجهة اليسرى مقارنة بالانحناء الطبيعي بالجهة المقابلة.",
        whyIq: "رؤية قوس الأسنان على القالب تسهل اكتشاف أي تشوه أو انحراف في شكل القوس (distortion of arch form) مقارنة بالشكل المنتظم.",
        tipIq: "يشمل كشف الشذوذات أيضاً تشوه شكل قوس الأسنان (distortion of arch form).",
        tipEn: "Detect abnormality, e.g. localized enlargements, distortion of arch form.",
        drawCue: "distortion"
      },
      {
        id: "sc-progress",
        labelAr: "4. استخدام 6: قياس التقدم خلال العلاج",
        badgeEn: "Use 6 · Measure Progress",
        duration: 8,
        focus: { cx: 0.65, cy: 0.5, scale: 1.32 },
        spotlight: { x: 0.66, y: 0.5, r: 0.26 },
        highlightTargetId: "t3",
        defaultParam: 55,
        seeIq: "الانتقال من الأسنان المتزاحمة بالوسط نحو القوس المرتب باليمين يورينا قياس التقدم الفعلي خطوة بخطوة.",
        whyIq: "لما نقيس بالفرجار التغيير أثناء العلاج نعرف بوضوح مقدار التقدم الحاصل (measure progress during treatment) وهل الخطة تسير بالاتجاه الصحيح.",
        tipIq: "الاستخدام 6: قياس التقدم الحاصل أثناء العلاج (measure progress during treatment).",
        tipEn: "6. Measure progress during treatment.",
        drawCue: "progress"
      },
      {
        id: "sc-space-calc",
        labelAr: "5. استخدام 8: حساب متطلبات المساحة",
        badgeEn: "Use 8 · Space Requirements/Discrepancies",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.52 },
        spotlight: { x: 0.5, y: 0.5, r: 0.21 },
        highlightTargetId: "t3",
        defaultParam: 48,
        seeIq: "الفرجار الحديدي بالوسط ينفتح بين الأسنان المزدحمة ليحسب الفرق بين المساحة المطلوبة لترتيب الأسنان والمساحة المتوفرة بالقوس.",
        whyIq: "حساب مجموع متطلبات المساحة أو النقص فيها (total space requirements/discrepancies) هو أساس التخطيط لمعرفة مقدار الفراغ الناقص أو الزائد بالقوس.",
        tipIq: "الاستخدام 8: حساب مجموع متطلبات وتباينات المساحة (total space requirements/discrepancies).",
        tipEn: "8. Calculate total space requirements/discrepancies.",
        drawCue: "caliper"
      },
      {
        id: "sc-before-after",
        labelAr: "6. استخدام 9أ: سجل قبل وبعد مباشرة",
        badgeEn: "Use 9 · Before & Immediately After",
        duration: 8,
        focus: { cx: 0.78, cy: 0.52, scale: 1.48 },
        spotlight: { x: 0.78, y: 0.52, r: 0.20 },
        highlightTargetId: "t4",
        defaultParam: 72,
        seeIq: "شوف أول قالبين بمجموعة اليمين: قالب قبل العلاج المزدحم يمه مباشرة قالب ما بعد انتهاء التقويم المرتب لتوثيق الفرق المباشر.",
        whyIq: "وجود سجل قبل العلاج ومباشرة بعد انتهاء العلاج يتيح للطبيب دراسة خطوات وإجراءات العلاج التي تم تطبيقها ومقارنة النتيجة الفورية بالوضع الأولي.",
        tipIq: "الاستخدام 9 يوفر سجل قبل العلاج (before) ومباشرة بعد العلاج (immediately after).",
        tipEn: "Provide record before, immediately, after and several years following treatment.",
        drawCue: "timeline-1"
      },
      {
        id: "sc-stability",
        labelAr: "7. استخدام 9ب: دراسة الثبات بعد سنوات",
        badgeEn: "Use 9 · Treatment Procedures & Stability",
        duration: 8,
        focus: { cx: 0.85, cy: 0.52, scale: 1.55 },
        spotlight: { x: 0.87, y: 0.52, r: 0.19 },
        highlightTargetId: "t4",
        defaultParam: 90,
        seeIq: "الضوء يتقدم لأبعد قالب بأقصى اليمين ليمثل المتابعة بعد عدة سنوات والتأكد من ثبات الأسنان.",
        whyIq: "التقويم ما ينتهي بس برفع الحاصرات؛ الأهم التأكد إن النتيجة مستقرة وما رجع الازدحام (stability).",
        tipIq: "الهدف من سجل السنوات اللاحقة: دراسة طرق العلاج ومدى الثبات (studying treatment procedures and stability).",
        tipEn: "Several years following treatment for the purpose of studying treatment procedures and stability.",
        drawCue: "stability"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const pNorm = st.paramVal / 100;
      if (cue === "enlargement") {
        h2.drawShockRings(ctx, toPx(0.215, 0.45).x, toPx(0.215, 0.45).y, t, 30, "#FB7185");
        h2.drawCanvasPill(ctx, toPx(0.215, 0.31).x, toPx(0.215, 0.31).y, "Localized Enlargement", "#FB7185");
      } else if (cue === "distortion") {
        h2.drawFlowTrack(ctx, [toPx(0.08, 0.36), toPx(0.11, 0.5), toPx(0.15, 0.62)], t, "#FBBF24", { width: 2.5, showTip: true });
      } else if (cue === "caliper" || cue === "progress") {
        const span = 0.04 + pNorm * 0.045;
        const pL = toPx(0.5 - span, 0.56);
        const pR = toPx(0.5 + span, 0.56);
        h2.drawFixedGuide(ctx, pL, pR, `${(8 + pNorm * 8).toFixed(1)} mm`, "#38BDF8", false);
      } else if (cue === "timeline-1" || cue === "stability") {
        h2.drawFlowTrack(ctx, [toPx(0.73, 0.68), toPx(0.84, 0.68), toPx(0.93, 0.68)], t, "#2DD4BF", { width: 2.5, pulseCount: 3, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.84, 0.33).x, toPx(0.84, 0.33).y, "Before → After → Years Stability", "#2DD4BF");
      } else {
        h2.drawShockRings(ctx, toPx(0.215, 0.45).x, toPx(0.215, 0.45).y, t, 24, "#FB7185");
        h2.drawFlowTrack(ctx, [toPx(0.72, 0.68), toPx(0.94, 0.68)], t, "#2DD4BF", { width: 2.2, showTip: true });
      }
    }
  },

  "p3-t2": {
    topicId: "p3-t2",
    simId: "p3-model-parts",
    imageUrl: "./src/assets/images/model_anatomic_artistic_1796859940325.jpg",
    supportsXray: false,
    imageAlt: "Study model divided into anatomic portion showing teeth and surrounding soft tissues and artistic stone base trimmed symmetrically",
    hudTitleAr: "أجزاء قوالب الدراسة (التشريحي والفني)",
    hudBadgeEn: "Anatomic Portion · Artistic Portion",
    interactiveParam: {
      labelAr: "مؤشر تمييز الحد بين الجزء التشريحي والقاعدة الفنية:",
      minLabel: "كشف القاعدة الفنية",
      maxLabel: "حماية الجزء التشريحي",
      defaultVal: 70,
      formatReadout: (v) =>
        v < 40
          ? { text: `تهذيب الـ Artistic Stone Base فقط (${Math.round(v)}%)`, tone: "info" }
          : v <= 75
          ? { text: `خط الفصل بين الـ Anatomic والـ Artistic (${Math.round(v)}%) ✓`, tone: "ok" }
          : { text: `حفظ كامل للـ Anatomic Portion دون لمس (${Math.round(v)}%) ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.12, y: 0.31 },
      p1: { x: 0.39, y: 0.31 },
      handleLabel: "اسحب خط الحماية ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الجزء التشريحي (Anatomic Portion)",
        titleEn: "The Anatomic Portion (Actual Impression)",
        descIq: "الـ Anatomic portion هو الطبعة الحقيقية للـ dental arch والتراكيب الرخوة المحيطة (surrounding soft tissue structures) ويجب حفظه.",
        syncKeywords: ["The anatomic portion", "actual impression", "surrounding soft tissue structures"],
        posPct: { x: 25.5, y: 40 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "الجزء الواجب حفظه عند القص",
        titleEn: "Must Be Preserved When Trimming",
        descIq: "الأسنان واللثة وعمق الدهليز بالجزء التشريحي ممنوع لمسها بماكنة القص ولازم نحافظ عليها كاملة (must be preserved when trimming).",
        syncKeywords: ["must be preserved when trimming"],
        posPct: { x: 74, y: 46 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "القاعدة الحجرية الساندة (Stone Base)",
        titleEn: "The Artistic Portion · Stone Base",
        descIq: "الـ Artistic portion هو قاعدة الحجر (stone base) اللي تسند الجزء التشريحي وتشيله بثبات.",
        syncKeywords: ["The artistic portion", "stone base"],
        posPct: { x: 25.5, y: 24.5 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "القص الممثل للقوس والمريح للعين",
        titleEn: "Depicts Dental Arch Form & Pleasing",
        descIq: "ينقص الجزء الفني بشكل يعكس شكل قوس الأسنان (depicts the dental arch form) ويكون حلو ومريح للعين (pleasing to the eye).",
        syncKeywords: ["dental arch form", "pleasing to the eye"],
        posPct: { x: 72, y: 71 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-parts-all",
        labelAr: "1. تقسيم القالب إلى جزئين رئيسيين",
        badgeEn: "Two Parts of Study Models",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.44 },
        highlightTargetId: "t1",
        defaultParam: 70,
        seeIq: "كدامك القالب منقسم بوضوح إلى طبقة الأسنان واللثة الحقيقية بالوسط والقاعدة الحجرية الهندسية بأعلى وأسفل القالب.",
        whyIq: "لغرض الوصف والتصنيع نقسم أي قالب دراسة لجزئين حتى يعرف الفني وطبيب الأسنان وين يقص بالضبط ووين يمنع الاقتراب.",
        tipIq: "تنقسم قوالب الدراسة إلى جزئين: الجزء التشريحي (anatomic portion) والجزء الفني (artistic portion).",
        tipEn: "The study models can be divided into two parts: The anatomic portion and The artistic portion.",
        drawCue: "overview"
      },
      {
        id: "sc-anat-def",
        labelAr: "2. ما هو الجزء التشريحي؟",
        badgeEn: "The Anatomic Portion Definition",
        duration: 8,
        focus: { cx: 0.255, cy: 0.48, scale: 1.45 },
        spotlight: { x: 0.255, y: 0.48, r: 0.25 },
        highlightTargetId: "t1",
        defaultParam: 80,
        seeIq: "الإضاءة تركز على الأسنان واللثة المحيطة بين الفكين العلوي والسفلي وهي النسخة المباشرة من طبعة فم المريض.",
        whyIq: "هذا الجزء هو السجل الطبي الفعلي اللي تاخذ منه كل القياسات والتشخيص وماكو أي تدخل جمالي عليه.",
        tipIq: "الـ Anatomic portion هو الطبعة الفعلية لقوس الأسنان والتراكيب الرخوة المحيطة به.",
        tipEn: "The anatomic portion is that part which is the actual impression of the dental arch and its surrounding soft tissue structures.",
        drawCue: "anatomic"
      },
      {
        id: "sc-anat-preserve",
        labelAr: "3. قاعدة ذهبية: ممنوع لمس الجزء التشريحي",
        badgeEn: "Must Be Preserved When Trimming",
        duration: 8,
        focus: { cx: 0.74, cy: 0.46, scale: 1.52 },
        spotlight: { x: 0.74, y: 0.46, r: 0.22 },
        highlightTargetId: "t2",
        defaultParam: 90,
        seeIq: "الخط الذهبي يحمي اللثة والأسنان بالقالب الأيمن ويمنع قرص الماكنة من الاقتراب من حدودها.",
        whyIq: "إذا قصيت من اللثة أو الـ vestibule بالخطأ راح تدمر الدليل التشريحي لقوس الأسنان وتفقد دقة الطبعة.",
        tipIq: "سؤال امتحان كلاسيكي: الجزء الذي يجب الحفاظ عليه عند القص هو الـ anatomic portion.",
        tipEn: "This is the part, which must be preserved when trimming the model.",
        drawCue: "preserve"
      },
      {
        id: "sc-artistic-base",
        labelAr: "4. ما هو الجزء الفني (Stone Base)؟",
        badgeEn: "The Artistic Portion · Stone Base",
        duration: 8,
        focus: { cx: 0.255, cy: 0.25, scale: 1.48 },
        spotlight: { x: 0.255, y: 0.25, r: 0.22 },
        highlightTargetId: "t3",
        defaultParam: 30,
        seeIq: "الضوء يتجه إلى القاعدة الجبسية العلوية المضلعة التي ترتكز عليها وتستند إليها منطقة الأسنان واللثة بصلابة وثبات.",
        whyIq: "الـ artistic portion هو قاعدة الحجر الساندة (stone base supporting the anatomic portion) التي تمنح القالب جسماً ثابتاً للعرض والحفظ دون لمس الأسنان.",
        tipIq: "الـ Artistic portion هو قاعدة الحجر (stone base) التي تسند الجزء التشريحي.",
        tipEn: "The artistic portion is the stone base supporting the anatomic portion.",
        drawCue: "artistic-top"
      },
      {
        id: "sc-artistic-trim",
        labelAr: "5. كيف ينقص الجزء الفني؟",
        badgeEn: "Depicts Dental Arch Form",
        duration: 8,
        focus: { cx: 0.72, cy: 0.7, scale: 1.48 },
        spotlight: { x: 0.72, y: 0.68, r: 0.23 },
        highlightTargetId: "t4",
        defaultParam: 35,
        seeIq: "شوف أضلاع القاعدة السفلية بالقالب الأيمن شلون مقصوصة بزوايا تساير تقوس الأسنان بداخلها.",
        whyIq: "القاعدة ما تنقص بشكل عشوائي بل تنقص بطريقة تعكس شكل قوس الأسنان بشكل عام (depicts the dental arch form) وتكون مريحة للعين.",
        tipIq: "يُقص الجزء الفني بطريقة تعكس بشكل عام شكل قوس الأسنان وتكون مريحة للعين.",
        tipEn: "This portion is trimmed in a manner, which depicts, in a general way, the dental arch form and is pleasing to the eye.",
        drawCue: "artistic-bot"
      },
      {
        id: "sc-compare-parts",
        labelAr: "6. المقارنة الحاسمة بين الجزئين",
        badgeEn: "Anatomic vs Artistic Contrast",
        duration: 8,
        focus: { cx: 0.26, cy: 0.52, scale: 1.25 },
        spotlight: { x: 0.26, y: 0.52, r: 0.31 },
        highlightTargetId: "t1",
        defaultParam: 62,
        seeIq: "خطان متوازيان يميزان الحدود الفاصلة بين المنطقة الخضراء المحفوظة بالوسط والقاعدة الزرقاء المقصوصة فوك وجوا.",
        whyIq: "هذا الفصل البصري يوضح القاعدة الأساسية: الجزء التشريحي (الأسنان والأنسجة الرخوة) يُحفظ بالكامل ولا يُمس بينما الجزء الفني (قاعدة الحجر) هو فقط الجزء الذي يُقص ويُهذب.",
        tipIq: "الـ Anatomic يمثل الطبعة الفعلية ويُحفظ بالكامل بينما الـ Artistic هو قاعدة الـ stone ويُقص ليمثل القوس ويرضي العين.",
        tipEn: "Anatomic = actual impression (preserved) · Artistic = stone base (trimmed to depict arch form).",
        drawCue: "split-compare"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const pNorm = st.paramVal / 100;
      if (cue === "anatomic" || cue === "preserve") {
        h2.drawFixedGuide(ctx, toPx(0.10, 0.31), toPx(0.41, 0.31), "Protected Boundary", "#2DD4BF", false);
        h2.drawFixedGuide(ctx, toPx(0.10, 0.66), toPx(0.41, 0.66), "Lower Boundary", "#2DD4BF", false);
        const pt = toPx(0.74, 0.46);
        h2.drawShockRings(ctx, pt.x, pt.y, t, 30, "#FBBF24");
      } else if (cue === "artistic-top") {
        h2.drawFlowTrack(ctx, [toPx(0.10, 0.26), toPx(0.255, 0.22), toPx(0.41, 0.26)], t, "#38BDF8", { width: 2.5, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.255, 0.14).x, toPx(0.255, 0.14).y, "Artistic Stone Base", "#38BDF8");
      } else if (cue === "artistic-bot") {
        h2.drawFlowTrack(ctx, [toPx(0.55, 0.72), toPx(0.67, 0.76), toPx(0.89, 0.73)], t, "#A78BFA", { width: 2.5, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.72, 0.86).x, toPx(0.72, 0.86).y, "Depicts Dental Arch Form", "#A78BFA");
      } else {
        h2.drawFixedGuide(ctx, toPx(0.09, 0.31), toPx(0.42, 0.31), `Protection ${Math.round(pNorm * 100)}%`, "#2DD4BF", true);
        h2.drawFixedGuide(ctx, toPx(0.55, 0.61), toPx(0.89, 0.61), "Artistic Trim Cut", "#A78BFA", true);
      }
    }
  },

  "p3-t3": {
    topicId: "p3-t3",
    simId: "p3-preliminary",
    imageUrl: "./src/assets/images/preliminary_model_trimming_1796859941122.jpg",
    supportsXray: false,
    imageAlt: "Raw plaster study model with peripheral flash, occlusal nodules, and posterior extensions cleaned with a knife and occluded with a pink wax bite",
    hudTitleAr: "تصنيع وتهذيب القوالب (الإجراءات التمهيدية الأربعة)",
    hudBadgeEn: "Flash · Nodules · Posterior Extensions · Wax Bite",
    interactiveParam: {
      labelAr: "مراحل التنظيف التمهيدي وإطباق الشمع (Preliminary Progress):",
      minLabel: "قالب خام بزوائد",
      maxLabel: "نظيف ومطبق بـ Wax Bite",
      defaultVal: 72,
      formatReadout: (v) =>
        v < 35
          ? { text: `قالب خام: Flash + Nodules + Extensions (${Math.round(v)}%) ⚠️`, tone: "warn" }
          : v <= 70
          ? { text: `تنظيف الزوائد والنتوءات بالسكين (${Math.round(v)}%)`, tone: "info" }
          : { text: `إطباق جاهز باستخدام الـ Wax Bite (${Math.round(v)}%) ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.25, y: 0.5 },
      p1: { x: 0.78, y: 0.5 },
      handleLabel: "اسحب تقدم التجهيز ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الزوائد المحيطية (Excess Flash)",
        titleEn: "Remove Excess Flash & Periphery Bulk",
        descIq: "الخطوة الأولى إزالة أي زوائد جبسية رقيقة (excess flash) أو كتل جبس زايدة واضحة على محيط القوالب (periphery).",
        syncKeywords: ["excess flash", "excessive bulk", "periphery"],
        posPct: { x: 11, y: 21 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "النتوءات الإطباقية (Nodules)",
        titleEn: "Remove Occluding Surface Nodules",
        descIq: "الخطوة الثانية تنظيف أي حبيبات جبسية (nodules) متكونة على سطوح العض للأسنان (occluding surfaces) لأنها تعيق الإطباق.",
        syncKeywords: ["nodules", "occluding surfaces"],
        posPct: { x: 26, y: 31 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "الامتدادات الخلفية (Posterior Extensions)",
        titleEn: "Remove Blocking Posterior Extensions",
        descIq: "الخطوة الثالثة إزالة أي امتدادات بالمناطق الخلفية (posterior areas) التي تمنع إطباق القالبين (prevent occluding).",
        syncKeywords: ["posterior areas", "prevent occluding"],
        posPct: { x: 28.5, y: 60 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "الإطباق بعضة الشمع (Wax Bite)",
        titleEn: "Occlude Models Using Wax Bite",
        descIq: "الخطوة الرابعة باستخدام عضة الشمع الوردية (wax bite) نطبق القالب العلوي على السفلي بالوضع الصحيح قبل القص.",
        syncKeywords: ["wax bite", "occlude the models"],
        posPct: { x: 82.5, y: 51.5 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-pre-all",
        labelAr: "1. النظرة الشاملة للإجراءات التمهيدية",
        badgeEn: "4 Preliminary Procedures",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.45 },
        highlightTargetId: "t4",
        defaultParam: 72,
        seeIq: "على اليسار القالب أول ما طلع من الصب وبيه زوائد وبالوسط سكين المختبر تنظفه وباليمين القالبين مطبقين بعضة الشمع.",
        whyIq: "ما يصير تودي القالب مباشرة على ماكنة القص وهو بيه زوائد أو حبوب على الأسنان لأن الإطباق راح يطلع غلط من البداية.",
        tipIq: "أربع خطوات تمهيدية: إزالة excess flash من المحيط + إزالة nodules عن سطوح العض + إزالة الزوائد الخلفية + الإطباق بالـ wax bite.",
        tipEn: "Remove excess flash/bulk · Remove nodules on occluding surfaces · Remove posterior extensions · Occlude using wax bite.",
        drawCue: "overview"
      },
      {
        id: "sc-flash",
        labelAr: "2. الخطوة 1: إزالة الـ Excess Flash",
        badgeEn: "Step 1 · Excess Flash on Periphery",
        duration: 8,
        focus: { cx: 0.18, cy: 0.28, scale: 1.5 },
        spotlight: { x: 0.16, y: 0.25, r: 0.22 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "شوف الأطراف الجبسية الخشنة المبعثرة حول محيط القالب العلوي باليسار اللي تنكسر وتشوه حدود الـ periphery.",
        whyIq: "هاي الحواف الزايدة تمنعك تلزم القالب براحة وتصطدم بالأسنان أو بالطاولة وتعرض الحواف للكسر.",
        tipIq: "الإجراء الأول: إزالة أي excess flash أو كتل كبيرة واضحة على محيط القوالب.",
        tipEn: "1. Remove any excess flash or obviously excessive bulk on the periphery of the models.",
        drawCue: "flash"
      },
      {
        id: "sc-nodules",
        labelAr: "3. الخطوة 2: تنظيف الـ Nodules",
        badgeEn: "Step 2 · Occluding Surface Nodules",
        duration: 8,
        focus: { cx: 0.22, cy: 0.34, scale: 1.65 },
        spotlight: { x: 0.25, y: 0.34, r: 0.17 },
        highlightTargetId: "t2",
        defaultParam: 28,
        seeIq: "الحلقات الحمراء تحيط مباشرة بنتوءات جبسية صغيرة بارزة (nodules) كاعدة وسط السطوح الإطباقية للأرحاء في القالب الأيسر.",
        whyIq: "وجود نتوء صغير واحد على سطوح العض للأسنان (occluding surfaces) يمنع تلاقي القالب العلوي والسفلي بشكل صحيح ويفسد الإطباق.",
        tipIq: "الإجراء الثاني: إزالة أي nodules موجودة على سطوح العض للأسنان (occluding surfaces).",
        tipEn: "2. Remove any nodules that may be present on the occluding surfaces of the teeth.",
        drawCue: "nodules"
      },
      {
        id: "sc-posterior",
        labelAr: "4. الخطوة 3: إزالة الزوائد الخلفية",
        badgeEn: "Step 3 · Posterior Extensions",
        duration: 8,
        focus: { cx: 0.19, cy: 0.65, scale: 1.5 },
        spotlight: { x: 0.20, y: 0.63, r: 0.22 },
        highlightTargetId: "t3",
        defaultParam: 32,
        seeIq: "تظهر عند الأطراف الخلفية للقالب السفلي زوائد وامتدادات جبسية كبيرة بارزة باتجاه الخلف تتصادم وتمنع تقارب الفكين.",
        whyIq: "هذه الامتدادات في المناطق الخلفية (posterior areas) تمنع إطباق القالبين على بعض لذلك يجب إزالتها قبل تجربة الإطباق.",
        tipIq: "الإجراء الثالث: إزالة أي extensions بالمناطق الخلفية تمنع إطباق القوالب.",
        tipEn: "3. Remove any extensions in the posterior areas that prevent occluding of the models.",
        drawCue: "posterior"
      },
      {
        id: "sc-carving",
        labelAr: "5. مرحلة التشذيب بالسكين",
        badgeEn: "Sculpting Flash & Nodules Clean",
        duration: 8,
        focus: { cx: 0.51, cy: 0.48, scale: 1.45 },
        spotlight: { x: 0.51, y: 0.48, r: 0.25 },
        highlightTargetId: "t2",
        defaultParam: 55,
        seeIq: "سكين المختبر بالوسط يشيل الزوائد والحبيبات بلطف من المحيط والحفر بدون ما يأذي تيجان الأسنان.",
        whyIq: "لازم التنظيف يكون حذر باليد بسكين ناعمة حتى تحافظ على شكل السطح الإطباقي الحقيقي وما تحك مينا الجبس.",
        tipIq: "ننظف المحيط والسطوح الإطباقية والمناطق الخلفية قبل تجربة تطبيق الفكين.",
        tipEn: "Clean periphery flash, occlusal nodules, and posterior extensions carefully before occluding.",
        drawCue: "carving"
      },
      {
        id: "sc-waxbite",
        labelAr: "6. الخطوة 4: الإطباق بعضة الشمع (Wax Bite)",
        badgeEn: "Step 4 · Wax Bite Occlusion",
        duration: 8,
        focus: { cx: 0.825, cy: 0.5, scale: 1.52 },
        spotlight: { x: 0.825, y: 0.51, r: 0.22 },
        highlightTargetId: "t4",
        defaultParam: 90,
        seeIq: "صفيحة الشمع الوردية تثبت القالبين العلوي والسفلي بوضعية إطباق المريض الحقيقية بكل دقة.",
        whyIq: "بعد ما ننظف كل العوائق نحط الـ wax bite بين القالبين حتى يثبتون بنفس علاقة الفكين داخل فم المريض أثناء قص الظهر.",
        tipIq: "الإجراء الرابع: استخدام عضة الشمع (wax bite) لإطباق القالبين معاً قبل القص النهائي.",
        tipEn: "4. Using the wax bite, occlude the models.",
        drawCue: "waxbite"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const pNorm = st.paramVal / 100;
      if (cue === "flash") {
        h2.drawFlowTrack(ctx, [toPx(0.05, 0.22), toPx(0.16, 0.11), toPx(0.30, 0.26)], t, "#38BDF8", { width: 2.2, dashed: true, showTip: true });
      } else if (cue === "nodules") {
        const pA = toPx(0.26, 0.31);
        const pB = toPx(0.26, 0.39);
        h2.drawShockRings(ctx, pA.x, pA.y, t, 22, "#FB7185");
        h2.drawShockRings(ctx, pB.x, pB.y, t, 22, "#FB7185");
      } else if (cue === "posterior") {
        const pL = toPx(0.06, 0.59);
        const pR = toPx(0.285, 0.60);
        h2.drawShockRings(ctx, pL.x, pL.y, t, 24, "#FBBF24");
        h2.drawShockRings(ctx, pR.x, pR.y, t, 24, "#FBBF24");
      } else if (cue === "waxbite") {
        h2.drawFlowTrack(ctx, [toPx(0.71, 0.515), toPx(0.94, 0.515)], t, "#2DD4BF", { width: 2.6, pulseCount: 3, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.825, 0.39).x, toPx(0.825, 0.39).y, "Wax Bite Seated", "#2DD4BF");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.24, 0.5), toPx(0.78, 0.5)], t, "#38BDF8", { width: 2.2, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.51, 0.20).x, toPx(0.51, 0.20).y, `Prep ${Math.round(pNorm * 100)}%`, "#38BDF8");
      }
    }
  },

  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-fabrication-steps",
    imageUrl: "./src/assets/images/seven_trimming_steps_1796859941671.jpg",
    supportsXray: false,
    imageAlt: "Orthodontic wet model trimmer wheel beside four progressive trimmed white study model stages from flat base to final occlusal alignment",
    hudTitleAr: "الخطوات الإجرائية لتصنيع قالب الدراسة (1 إلى 7)",
    hudBadgeEn: "7-Step Trimming · Base · Back · Buccal · Heel Cuts",
    interactiveParam: {
      labelAr: "التسلسل المرحلي للقص (من المرحلة 1 إلى 7):",
      minLabel: "المرحلة 1 (القاعدة)",
      maxLabel: "المرحلة 7 (الإطباق النهائي)",
      defaultVal: 55,
      formatReadout: (v) => {
        const step = Math.max(1, Math.min(7, Math.round(1 + (v / 100) * 6)));
        return {
          text: `الخطوة الإجرائية (${step} / 7)`,
          tone: step >= 6 ? "ok" : step >= 3 ? "info" : "warn"
        };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.22, y: 0.72 },
      p1: { x: 0.90, y: 0.72 },
      handleLabel: "اسحب خطوات القص 1→7 ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "قص القاعدة وتوازي مستوى الإطباق (1–2)",
        titleEn: "Base Flat & Parallel to Occlusal Plane",
        descIq: "الخطوتان 1 و 2 على قرص القص: تعديل القاعدة مسطحة وجعلها متوازية ويا مستوى الإطباق (parallel to occlusal plane).",
        syncKeywords: ["Trimming the base flat", "parallel to occlusal plane"],
        posPct: { x: 27, y: 39 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "قص السطح الخلفي والقصات الجانبية (3–4)",
        titleEn: "Posterior Back & Lateral Buccal Cuts",
        descIq: "الخطوة 3 قص السطح الخلفي (posterior back surface) والخطوة 4 قص الجوانب الخدية (lateral buccal cuts) بتناظر.",
        syncKeywords: ["posterior back surface", "lateral buccal cuts"],
        posPct: { x: 48, y: 42 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "القصات الخلفية المائلة للكعب (5)",
        titleEn: "Posterior Heel Cuts",
        descIq: "الخطوة 5 قص الزوايا الخلفية المائلة للكعب (posterior heel cuts) بزاوية محددة بين الخلف والجوانب.",
        syncKeywords: ["posterior heel cuts"],
        posPct: { x: 63, y: 39 },
        color: "#A78BFA"
      },
      {
        id: "t4",
        labelAr: "الجلوس على الظهر والفحص النهائي (6–7)",
        titleEn: "Sitting on Backs & Final Alignment Check",
        descIq: "الخطوة 6 جلوس القالبين بثبات على ظهورها (sitting stably on their backs) والخطوة 7 فحص المحاذاة الخلفية والإطباق النهائي.",
        syncKeywords: ["sitting stably on their backs", "occlusal alignment check"],
        posPct: { x: 88, y: 51 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-step-1",
        labelAr: "1. الخطوة 1: قص القاعدة مستوية",
        badgeEn: "Step 1 · Trimming the Base Flat",
        duration: 8,
        focus: { cx: 0.22, cy: 0.5, scale: 1.38 },
        spotlight: { x: 0.21, y: 0.5, r: 0.26 },
        highlightTargetId: "t1",
        defaultParam: 5,
        seeIq: "أقصى اليسار قرص جهاز قص القوالب الحجري (Model Trimmer) وبجنبه القالب بأول خطوة قص للقاعدة السفلية والعلوية.",
        whyIq: "القاعدة المستوية هي الأساس اللي يرتكز عليه القالب وما يصير ننتقل للجوانب قبل لا نقعد القاعدة عدل.",
        tipIq: "الخطوة الإجرائية 1: قص قاعدة القالب بشكل مسطح ومستوٍ (Trimming the base flat).",
        tipEn: "(1) Trimming the base flat.",
        drawCue: "step1"
      },
      {
        id: "sc-step-2",
        labelAr: "2. الخطوة 2: التوازي مع مستوى الإطباق",
        badgeEn: "Step 2 · Parallel to Occlusal Plane",
        duration: 8,
        focus: { cx: 0.28, cy: 0.5, scale: 1.52 },
        spotlight: { x: 0.28, y: 0.5, r: 0.20 },
        highlightTargetId: "t1",
        defaultParam: 22,
        seeIq: "شوف الخطوط الأفقية الثلاثة المتوازية: القاعدة الفوك ومستوى الإطباق بالوسط والقاعدة الجوا.",
        whyIq: "إذا مالت القاعدة عن مستوى الإطباق راح تبين أسنان المريض مائلة للناظر رغم إنها مستوية بالحقيقة!",
        tipIq: "الخطوة 2: فحص مستوى القاعدة بحيث تكون متوازية مع مستوى الإطباق.",
        tipEn: "(2) Checking level parallel to occlusal plane.",
        drawCue: "step2"
      },
      {
        id: "sc-step-3",
        labelAr: "3. الخطوة 3: قص السطح الخلفي",
        badgeEn: "Step 3 · Posterior Back Surface",
        duration: 8,
        focus: { cx: 0.44, cy: 0.5, scale: 1.48 },
        spotlight: { x: 0.43, y: 0.5, r: 0.22 },
        highlightTargetId: "t2",
        defaultParam: 38,
        seeIq: "القالب الثاني بالوسط يركز على الخط الخلفي العمودي بحيث يكون السطح الخلفي للعلوي والسفلي باستقامة وحدة.",
        whyIq: "تطابق الظهرين بالخلف هو اللي يسمح للقالبين يوكفون بعدين على الميز باستقامة وبإطباق صحيح.",
        tipIq: "الخطوة 3: قص وتعديل السطح الخلفي للقالبين (Trimming the posterior back surface).",
        tipEn: "(3) Trimming the posterior back surface.",
        drawCue: "step3"
      },
      {
        id: "sc-step-4",
        labelAr: "4. الخطوة 4: القصات الجانبية الخدية",
        badgeEn: "Step 4 · Lateral Buccal Cuts",
        duration: 8,
        focus: { cx: 0.49, cy: 0.5, scale: 1.52 },
        spotlight: { x: 0.49, y: 0.49, r: 0.21 },
        highlightTargetId: "t2",
        defaultParam: 55,
        seeIq: "الخطوط المائلة على جانبي القالب الوسطي توضح قصات الجدار الجانبي المقابل للخد (buccal cuts).",
        whyIq: "تُنفَّذ القصات الجانبية الخدية (lateral buccal cuts) بشكل متناظر على جانبي القالب لتقترب من محيط الأسنان الجانبية وتعكس شكل القوس بانتظام.",
        tipIq: "الخطوة 4: قص الحواف الجانبية المقابلة للخد (Trimming the lateral buccal cuts).",
        tipEn: "(4) Trimming the lateral buccal cuts.",
        drawCue: "step4"
      },
      {
        id: "sc-step-5",
        labelAr: "5. الخطوة 5: قصات الكعب الخلفية",
        badgeEn: "Step 5 · Posterior Heel Cuts",
        duration: 8,
        focus: { cx: 0.67, cy: 0.5, scale: 1.55 },
        spotlight: { x: 0.66, y: 0.5, r: 0.21 },
        highlightTargetId: "t3",
        defaultParam: 72,
        seeIq: "الزاوية الخلفية المقطوعة بين الجدار الجانبي والظهر بالقالب الثالث تمثل الـ heel cut القياسية.",
        whyIq: "قص زوايا الكعب الخلفية (posterior heel cuts) يربط بين السطح الخلفي والقصات الجانبية الخدية بزوايا نظيفة ومرتبة تكمل الشكل القياسي لقاعدة قالب الدراسة.",
        tipIq: "الخطوة 5: قص الزوايا الخلفية المائلة للكعب (Trimming the posterior heel cuts).",
        tipEn: "(5) Trimming the posterior heel cuts.",
        drawCue: "step5"
      },
      {
        id: "sc-step-6",
        labelAr: "6. الخطوة 6: الثبات على الظهر",
        badgeEn: "Step 6 · Sitting Stably on Backs",
        duration: 8,
        focus: { cx: 0.87, cy: 0.51, scale: 1.48 },
        spotlight: { x: 0.87, y: 0.51, r: 0.21 },
        highlightTargetId: "t4",
        defaultParam: 88,
        seeIq: "القالب النهائي بأقصى اليمين يظهر القالبين العلوي والسفلي مطبقين معاً وهما يجلسان بثبات واستقرار تام على السطح الخلفي المستوي.",
        whyIq: "هذا هو الاختبار العملي لنجاح الخطوات السابقة: لازم يثبت القالبان المطبقان على ظهورهما (sitting stably on their backs) بلا ميلان أو اهتزاز.",
        tipIq: "الخطوة 6: التأكد من جلوس القالبين المطبقين بثبات على ظهورهم.",
        tipEn: "(6) Checking occluded models sitting stably on their backs.",
        drawCue: "step6"
      },
      {
        id: "sc-step-7",
        labelAr: "7. الخطوة 7: الفحص النهائي للإطباق",
        badgeEn: "Step 7 · Final Occlusal Alignment Check",
        duration: 8,
        focus: { cx: 0.55, cy: 0.5, scale: 1.05 },
        spotlight: { x: 0.88, y: 0.51, r: 0.23 },
        highlightTargetId: "t4",
        defaultParam: 100,
        seeIq: "المسار المضيء يعبر المراحل الأربع من قرص القص باليسار حتى التحقق النهائي من تناظر الإطباق والظهر باليمين.",
        whyIq: "في هذه الخطوة الأخيرة نفحص القوالب المقصوصة من الخلف ومن جهة الإطباق للتأكد من تطابقها التام وجاهزيتها كقالب دراسة متكامل.",
        tipIq: "الخطوة 7: الفحص النهائي للجهة الخلفية وتطابق الإطباق للقوالب المقصصوصة.",
        tipEn: "(7) Final posterior/occlusal alignment check of trimmed models.",
        drawCue: "step7"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      if (cue === "step1") {
        h2.drawFlowTrack(ctx, [toPx(0.11, 0.5), toPx(0.22, 0.5)], t, "#38BDF8", { width: 2.5, showTip: true });
      } else if (cue === "step2") {
        h2.drawFixedGuide(ctx, toPx(0.18, 0.37), toPx(0.37, 0.37), "Parallel Top", "#38BDF8", false);
        h2.drawFixedGuide(ctx, toPx(0.18, 0.52), toPx(0.37, 0.52), "Occlusal Plane", "#2DD4BF", false);
        h2.drawFixedGuide(ctx, toPx(0.18, 0.65), toPx(0.37, 0.65), "Parallel Base", "#38BDF8", false);
      } else if (cue === "step3") {
        h2.drawFixedGuide(ctx, toPx(0.395, 0.36), toPx(0.395, 0.65), "Back Plane", "#FBBF24", false);
      } else if (cue === "step4") {
        h2.drawFlowTrack(ctx, [toPx(0.41, 0.45), toPx(0.55, 0.41)], t, "#FBBF24", { width: 2.4, showTip: true });
      } else if (cue === "step5") {
        const pt = toPx(0.61, 0.40);
        h2.drawFixedAngleArc(ctx, pt, -0.4, 0.9, 26, "Heel Cut", "#A78BFA");
        h2.drawShockRings(ctx, pt.x, pt.y, t, 22, "#A78BFA");
      } else if (cue === "step6" || cue === "step7") {
        h2.drawFixedGuide(ctx, toPx(0.79, 0.52), toPx(0.97, 0.52), "Occlusal Aligned ✓", "#2DD4BF", false);
        h2.drawShockRings(ctx, toPx(0.88, 0.51).x, toPx(0.88, 0.51).y, t, 28, "#2DD4BF");
      }
    }
  },

  "p4-t2": {
    topicId: "p4-t2",
    simId: "p4-pont-measured",
    imageUrl: "./src/assets/images/pont_measured_landmarks_1796859942394.jpg",
    supportsXray: false,
    imageAlt: "Stainless orthodontic divider calipers measuring maxillary incisors width (SI) on left and maxillary cast highlighting MPV premolar groove and MMV molar pit landmarks on right",
    hudTitleAr: "تحليل بونت: المعالم المقاسة (SI و MPV و MMV)",
    hudBadgeEn: "1909 Pont · SI · MPV (Distal Groove) · MMV (Mesial Pits)",
    interactiveParam: {
      labelAr: "تغيير مجموع عرض القواطع المقاس بالفرجار SI (mm):",
      minLabel: "SI صغير (26 mm)",
      maxLabel: "SI كبير (36 mm)",
      defaultVal: 55,
      formatReadout: (v) => {
        const si = (26 + (v / 100) * 10).toFixed(1);
        return { text: `Sum of Incisors (SI) = ${si} mm`, tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.19, y: 0.57 },
      p1: { x: 0.36, y: 0.57 },
      handleLabel: "اسحب فتحة الفرجار (SI) ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "مجموع القواطع بالفرجار (SI)",
        titleEn: "Sum of Incisors (SI) with Calipers",
        descIq: "نقيس أكبر عرض للـ 4 maxillary incisors باستخدام الفرجار (calipers) ونسجل المجموع على خط بالمليمتر (SI).",
        syncKeywords: ["4 maxillary incisors", "Sum of Incisors", "calipers"],
        posPct: { x: 26, y: 53 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "نقطة الضاحك MPV (Distal Groove)",
        titleEn: "Measured Premolar Value (MPV)",
        descIq: "المسافة بين الضاحك الأول العلوي الأيمن والأيسر وتُقاس حصراً من النهاية الخلفية للأخدود الإطباقي (distal end of the occlusal groove).",
        syncKeywords: ["Measured Premolar Value", "distal end of the occlusal groove"],
        posPct: { x: 60.5, y: 48 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "نقطة الرحى MMV (Mesial Pits)",
        titleEn: "Measured Molar Value (MMV)",
        descIq: "المسافة بين الرحى الأولى العلوية اليمنى واليسرى وتُقاس حصراً من الحفر الأمامية على السطح الإطباقي (mesial pits on the occlusal surface).",
        syncKeywords: ["Measured Molar Value", "mesial pits on the occlusal surface"],
        posPct: { x: 59, y: 60 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "مؤشر ضيق القوس والتوسيع الجانبي",
        titleEn: "Narrowness & Lateral Expansion Needed",
        descIq: "يوضح نظام بونت (1909) درجة ضيق القوس في سوء الإطباق ومقدار التوسيع الجانبي (lateral expansion) المطلوب لترتيب الأسنان.",
        syncKeywords: ["lateral expansion", "1909"],
        posPct: { x: 74.5, y: 53 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-pont-1909",
        labelAr: "1. نظام بونت (1909) والفكرة الأساسية",
        badgeEn: "Pont 1909 · Width from 4 Incisors",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.44 },
        highlightTargetId: "t4",
        defaultParam: 55,
        seeIq: "على اليسار الفرجار يقيس عرض القواطع العلوية الأربعة وعلى اليمين تتصل القياسات بعرض القوس في منطقتي الضواحك والأرحاء.",
        whyIq: "بسنة 1909 وضع Pont قاعدة تقول إن مجرد قياس القواطع العلوية الأربعة يحدد تلقائياً شكد لازم يكون عرض القوس بالضواحك والأرحاء.",
        tipIq: "سنة 1909 قدّم Pont نظاماً يحدد عرض القوس بالضواحك والأرحاء تلقائياً من قياس 4 قواطع علوية.",
        tipEn: "In 1909 Pont presented a system whereby measurement of 4 maxillary incisors established arch width in premolar & molar region.",
        drawCue: "overview"
      },
      {
        id: "sc-pont-goal",
        labelAr: "2. الهدف: قياس الضيق والتوسيع الجانبي",
        badgeEn: "Degree of Narrowness & Lateral Expansion",
        duration: 8,
        focus: { cx: 0.745, cy: 0.5, scale: 1.38 },
        spotlight: { x: 0.745, y: 0.53, r: 0.25 },
        highlightTargetId: "t4",
        defaultParam: 50,
        seeIq: "الأسهم العرضية بين يمين ويسار الحنك تبين المسافة المستعرضة اللي نحتاج نفحص بيها درجة ضيق القوس.",
        whyIq: "هدف التحليل يعطينا مؤشر تقريبي لضيق أقواس الأسنان (degree of narrowness) ومقدار الـ lateral expansion المطلوب لترصيف الأسنان.",
        tipIq: "يكشف تحليل بونت درجة ضيق القوس في سوء الإطباق ومقدار التوسيع الجانبي (lateral expansion) المطلوب.",
        tipEn: "Gives approximate indication of degree of narrowness and amount of lateral expansion required for alignment.",
        drawCue: "expansion"
      },
      {
        id: "sc-si-calipers",
        labelAr: "3. حساب SI بالفرجار بالمليمتر",
        badgeEn: "Sum of Incisors (SI) · Calipers",
        duration: 8,
        focus: { cx: 0.26, cy: 0.52, scale: 1.48 },
        spotlight: { x: 0.26, y: 0.53, r: 0.22 },
        highlightTargetId: "t1",
        defaultParam: 60,
        seeIq: "إبرة الفرجار على اليسار تنفتح لتقيس أكبر عرض للقاطع المركزي والجانبي العلوي يميناً ويساراً ثم تُجمع بالمليمتر.",
        whyIq: "قياس أكبر عرض أفقي للـ 4 maxillary incisors بالفرجار وتسجيله على خط مستقيم بالـ mm يمثل قيمة SI التي نبني عليها كل الحسابات.",
        tipIq: "SI: يُقاس أكبر عرض للقواطع الأربعة بالفرجار (calipers) ويُسجل على خط بوحدة المليمتر (mm).",
        tipEn: "Sum of Incisors (SI): The greatest width of the incisors is measured with calipers recorded on a line (in mm).",
        drawCue: "si"
      },
      {
        id: "sc-mpv-distal",
        labelAr: "4. نقطة MPV (الضاحك الأول العلوي)",
        badgeEn: "MPV · Distal End of Occlusal Groove",
        duration: 8,
        focus: { cx: 0.745, cy: 0.46, scale: 1.52 },
        spotlight: { x: 0.745, y: 0.47, r: 0.22 },
        highlightTargetId: "t2",
        defaultParam: 55,
        seeIq: "الخط الأصفر الساطع يمتد بالعرض بين الضاحك الأول العلوي الأيمن والأيسر عند النهاية الخلفية للأخدود الإطباقي.",
        whyIq: "تحديد النقطة بالضبط يضمن عدم الخطأ: في الـ upper first premolars النقطة هي الـ distal end of the occlusal groove.",
        tipIq: "مهم وراد بالامتحان: تُقاس MPV من النهاية الخلفية للأخدود الإطباقي (distal end of the occlusal groove).",
        tipEn: "Measured Premolar Value (MPV): Upper right & left 1st premolar (distal end of the occlusal groove).",
        drawCue: "mpv"
      },
      {
        id: "sc-mmv-mesial",
        labelAr: "5. نقطة MMV (الرحى الأولى العلوية)",
        badgeEn: "MMV · Mesial Pits on Occlusal Surface",
        duration: 8,
        focus: { cx: 0.745, cy: 0.61, scale: 1.52 },
        spotlight: { x: 0.745, y: 0.60, r: 0.22 },
        highlightTargetId: "t3",
        defaultParam: 65,
        seeIq: "الخط الفيروزي يمتد بالعرض بين الحفر الأمامية على السطح الإطباقي (mesial pits on the occlusal surface) للرحى الأولى العلوية اليمنى والرحى الأولى العلوية اليسرى.",
        whyIq: "لا تخلط بين الضاحك والرحى: بالرحى الأولى العلوية النقطة المرجعية هي الحفر الأمامية على السطح الإطباقي (mesial pits) عكس الضاحك الذي نقيسه من النهاية الخلفية للأخدود.",
        tipIq: "نقطة امتحان حاسمة: تُقاس MMV من الحفر الأمامية على السطح الإطباقي للرحى الأولى (mesial pits on the occlusal surface).",
        tipEn: "Measured Molar Value (MMV): Upper right & left 1st molar (mesial pits on the occlusal surface).",
        drawCue: "mmv"
      },
      {
        id: "sc-compare-landmarks",
        labelAr: "6. مقارنة نقاط MPV ضد MMV",
        badgeEn: "Distal Groove (MPV) vs Mesial Pits (MMV)",
        duration: 8,
        focus: { cx: 0.745, cy: 0.54, scale: 1.38 },
        spotlight: { x: 0.745, y: 0.54, r: 0.26 },
        highlightTargetId: "t2",
        defaultParam: 55,
        seeIq: "الخطان الأصفر والفيروزي يظهران معاً على القوس العلوي الأيمن لترسيخ الفرق بين موقع قياس الضواحك وموقع الأرحاء.",
        whyIq: "هذا الفرق بين الـ distal end بالضاحك والـ mesial pits بالرحى يتكرر دائماً بالامتحانات السريرية والنظرية.",
        tipIq: "MPV عند الـ distal end للأخدود الإطباقي للضاحك الأول بينما MMV عند الـ mesial pits للرحى الأولى.",
        tipEn: "MPV = distal end of occlusal groove (1st premolar) · MMV = mesial pits on occlusal surface (1st molar).",
        drawCue: "both-lines"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const si = (26 + (st.paramVal / 100) * 10).toFixed(1);
      if (cue === "si") {
        h2.drawFixedGuide(ctx, toPx(0.185, 0.56), toPx(0.36, 0.56), `SI = ${si} mm`, "#38BDF8", false);
        h2.drawShockRings(ctx, toPx(0.188, 0.55).x, toPx(0.188, 0.55).y, t, 18, "#38BDF8");
        h2.drawShockRings(ctx, toPx(0.358, 0.55).x, toPx(0.358, 0.55).y, t, 18, "#38BDF8");
      } else if (cue === "mpv") {
        h2.drawFixedGuide(ctx, toPx(0.605, 0.48), toPx(0.885, 0.48), "MPV · Distal Groove", "#FBBF24", false);
        h2.drawShockRings(ctx, toPx(0.605, 0.48).x, toPx(0.605, 0.48).y, t, 18, "#FBBF24");
        h2.drawShockRings(ctx, toPx(0.885, 0.48).x, toPx(0.885, 0.48).y, t, 18, "#FBBF24");
      } else if (cue === "mmv") {
        h2.drawFixedGuide(ctx, toPx(0.59, 0.60), toPx(0.895, 0.60), "MMV · Mesial Pits", "#2DD4BF", false);
        h2.drawShockRings(ctx, toPx(0.59, 0.60).x, toPx(0.59, 0.60).y, t, 18, "#2DD4BF");
        h2.drawShockRings(ctx, toPx(0.895, 0.60).x, toPx(0.895, 0.60).y, t, 18, "#2DD4BF");
      } else if (cue === "both-lines" || cue === "expansion") {
        h2.drawFixedGuide(ctx, toPx(0.605, 0.48), toPx(0.885, 0.48), "MPV (Distal)", "#FBBF24", false);
        h2.drawFixedGuide(ctx, toPx(0.59, 0.60), toPx(0.895, 0.60), "MMV (Mesial)", "#2DD4BF", false);
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.36, 0.53), toPx(0.605, 0.48)], t, "#38BDF8", { width: 2, dashed: true, showTip: true });
        h2.drawFixedGuide(ctx, toPx(0.605, 0.48), toPx(0.885, 0.48), "MPV", "#FBBF24", true);
        h2.drawFixedGuide(ctx, toPx(0.59, 0.60), toPx(0.895, 0.60), "MMV", "#2DD4BF", true);
      }
    }
  },

  "p5-t1": {
    topicId: "p5-t1",
    simId: "p5-pont-formulas",
    imageUrl: "./src/assets/images/pont_arch_expansion_1796859943082.jpg",
    supportsXray: false,
    imageAlt: "Narrow constricted maxillary plaster arch requiring lateral expansion on left compared to expanded aligned arch with palatal expansion screw on right",
    hudTitleAr: "معادلات بونت المحسوبة (CPV و CMV) وقرار التوسيع",
    hudBadgeEn: "CPV = SI×100/80 · CMV = SI×100/64 · Expansion Rule",
    interactiveParam: {
      labelAr: "الفرق بين القيمة المقاسة والقيمة المحسوبة (Measured vs Calculated):",
      minLabel: "مقاس أقل (يحتاج توسيع)",
      maxLabel: "مقاس متوافق (لا توسيع)",
      defaultVal: 25,
      formatReadout: (v) =>
        v < 50
          ? { text: `Measured < Calculated -> التوسيع مطلوب (Expansion Required) ⚠️`, tone: "warn" }
          : v <= 75
          ? { text: `فرق بسيط قيد التقييم (${Math.round(v)}%)`, tone: "info" }
          : { text: `Measured = Calculated -> القوس متوافق ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.16, y: 0.46 },
      p1: { x: 0.39, y: 0.46 },
      handleLabel: "اسحب عرض القوس المقاس ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "القيمة المتوقعة للضواحك CPV",
        titleEn: "Calculated Premolar Value (CPV)",
        descIq: "العرض المتوقع بمنطقة الضواحك يُحسب بالمعادلة: CPV = SI × 100 ÷ 80.",
        syncKeywords: ["Calculated premolar value", "SI x 100/ 80"],
        posPct: { x: 27, y: 46 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "القيمة المتوقعة للأرحاء CMV",
        titleEn: "Calculated Molar Value (CMV)",
        descIq: "العرض المتوقع بمنطقة الأرحاء يُحسب بالمعادلة: CMV = SI × 100 ÷ 64.",
        syncKeywords: ["Calculated molar value", "SI x 100/ 64"],
        posPct: { x: 27, y: 61 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "الفرق بين المقاس والمحسوب",
        titleEn: "Measured vs Calculated Difference",
        descIq: "الفرق بين القيمة المقاسة على القالب والقيمة المحسوبة بالمعادلة (difference between the measured and calculated values) يحدد الحاجة للتوسيع.",
        syncKeywords: ["measured and calculated"],
        posPct: { x: 50, y: 50 },
        color: "#A78BFA"
      },
      {
        id: "t4",
        labelAr: "قرار التوسيع الجانبي (Expansion)",
        titleEn: "If Measured Value Is Less, Expansion Required",
        descIq: "إذا كانت القيمة المقاسة أقل من المحسوبة فالقوس أضيق من المطلوب والتوسيع الجانبي ضروري (expansion is required).",
        syncKeywords: ["expansion is required"],
        posPct: { x: 73, y: 49 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-calc-overview",
        labelAr: "1. فكرة المقارنة بين المقاس والمحسوب",
        badgeEn: "Measured vs Calculated Overview",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.44 },
        highlightTargetId: "t3",
        defaultParam: 28,
        seeIq: "على اليسار قوس ضيق ومزدحم قيمته المقاسة أقل من المحسوب وعلى اليمين القوس بعد التوسيع بمسمار التوسيع الحنكي.",
        whyIq: "بونت ينطينا رقمين: رقم نقيسه باليد من القالب (Measured) ورقم نطلعه بالمعادلة (Calculated) ونقارن بيناتهم.",
        tipIq: "الفرق بين القيم المقاسة والمحسوبة هو الذي يحدد الحاجة لتوسيع القوس.",
        tipEn: "The difference between the measured and calculated values determines the need for expansion.",
        drawCue: "overview"
      },
      {
        id: "sc-cpv-formula",
        labelAr: "2. معادلة الضواحك (CPV = SI×100/80)",
        badgeEn: "CPV Formula · Divide by 80",
        duration: 8,
        focus: { cx: 0.27, cy: 0.46, scale: 1.48 },
        spotlight: { x: 0.27, y: 0.46, r: 0.22 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "الخط الأصفر بالضواحك الأولى للقوس الضيق يقارن العرض المقاس مع المعادلة (SI × 100 ÷ 80).",
        whyIq: "المقام بمنطقة الضواحك عند بونت هو 80 دائماً وهو اللي يحدد شكد لازم يكون العرض بين الضاحكين الأولين.",
        tipIq: "معادلة CPV عند بونت: العرض المتوقع بالضواحك = SI × 100 تقسيم 80.",
        tipEn: "Calculated premolar value (CPV): expected arch width in premolar region = SI x 100/ 80.",
        drawCue: "cpv"
      },
      {
        id: "sc-cmv-formula",
        labelAr: "3. معادلة الأرحاء (CMV = SI×100/64)",
        badgeEn: "CMV Formula · Divide by 64",
        duration: 8,
        focus: { cx: 0.27, cy: 0.61, scale: 1.48 },
        spotlight: { x: 0.27, y: 0.60, r: 0.23 },
        highlightTargetId: "t2",
        defaultParam: 25,
        seeIq: "الخط الأزرق الخلفي بين الرحى الأولى اليمنى واليسرى يعرض معادلة الأرحاء (SI × 100 ÷ 64).",
        whyIq: "لأن القوس أعرض بالخلف من الأمام يكون المقام أصغر (64 بدل 80) فينطينا عرض محسوب أكبر للأرحاء.",
        tipIq: "معادلة CMV عند بونت: العرض المتوقع بالأرحاء = SI × 100 تقسيم 64.",
        tipEn: "Calculated molar value (CMV): expected arch width in molar region = SI x 100/ 64.",
        drawCue: "cmv"
      },
      {
        id: "sc-diff-check",
        labelAr: "4. فحص الفرق: متى نقرر التوسيع؟",
        badgeEn: "Difference Rule · Less = Expansion",
        duration: 8,
        focus: { cx: 0.28, cy: 0.42, scale: 1.38 },
        spotlight: { x: 0.27, y: 0.44, r: 0.26 },
        highlightTargetId: "t3",
        defaultParam: 20,
        seeIq: "الضيق الواضح بالجهة اليسرى وتراكب القواطع بالامام دليل على إن القيمة المقاسة أصغر من المحسوبة.",
        whyIq: "لما تكون القيمة المقاسة على القالب أصغر من القيمة المحسوبة بالمعادلة فهذا الفرق يعني أن عرض قوس الأسنان ضيق ولا يكفي الأسنان وبالتالي التوسيع مطلوب (expansion is required).",
        tipIq: "قاعدة امتحان ذهبية: إذا كانت القيمة المقاسة أقل من القيمة المحسوبة فالتوسيع مطلوب (expansion is required).",
        tipEn: "If measured value is less, expansion is required.",
        drawCue: "narrow"
      },
      {
        id: "sc-expansion-action",
        labelAr: "5. تنفيذ التوسيع الجانبي للقوس",
        badgeEn: "Lateral Expansion Appliance",
        duration: 8,
        focus: { cx: 0.73, cy: 0.49, scale: 1.45 },
        spotlight: { x: 0.73, y: 0.49, r: 0.25 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "المصباح على اليمين ينور القوس الموسع والأسهم تتجه يمين ويسار لتوضيح التوسيع الجانبي (lateral expansion) للوصول للشكل المثالي.",
        whyIq: "من نوسع القوس جانبياً بمقدار الفرق بين القيمة المحسوبة والقيمة المقاسة تنفتح المساحة الكافية لترصيف الأسنان بانتظام.",
        tipIq: "التوسيع الجانبي يرفع MPV و MMV حتى يصلان إلى القيم المحسوبة CPV و CMV.",
        tipEn: "Expansion brings the narrow measured arch width up to the calculated arch width.",
        drawCue: "expand"
      },
      {
        id: "sc-final-match",
        labelAr: "6. النتيجة النهائية: تطابق المقاس والمحسوب",
        badgeEn: "Measured Matches Calculated ✓",
        duration: 8,
        focus: { cx: 0.73, cy: 0.42, scale: 1.38 },
        spotlight: { x: 0.73, y: 0.44, r: 0.27 },
        highlightTargetId: "t4",
        defaultParam: 92,
        seeIq: "شوف القواطع الأربعة باليمين صارت مرصوفة بهدوء وتناغم ويا عرض الضواحك والأرحاء بعد التوسيع.",
        whyIq: "عندما تصل القيمة المقاسة إلى القيمة المحسوبة يصبح قوس الأسنان ذا حجم كافٍ لاستيعاب الأسنان في اصطفاف مثالي.",
        tipIq: "تذكر الأرقام دائماً: CPV نقسم على 80 و CMV نقسم على 64 والمقاس أقل يعني التوسيع مطلوب.",
        tipEn: "CPV = SI x 100/ 80 · CMV = SI x 100/ 64 · Measured < Calculated => Expansion required.",
        drawCue: "matched"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      const pNorm = st.paramVal / 100;
      if (cue === "cpv" || cue === "narrow") {
        h2.drawFixedGuide(ctx, toPx(0.16, 0.46), toPx(0.38, 0.46), "CPV = SI×100/80", "#FBBF24", false);
      } else if (cue === "cmv") {
        h2.drawFixedGuide(ctx, toPx(0.14, 0.61), toPx(0.40, 0.61), "CMV = SI×100/64", "#38BDF8", false);
      } else if (cue === "expand" || cue === "matched") {
        h2.drawFlowTrack(ctx, [toPx(0.70, 0.49), toPx(0.58, 0.49)], t, "#2DD4BF", { width: 2.5, showTip: true });
        h2.drawFlowTrack(ctx, [toPx(0.76, 0.49), toPx(0.88, 0.49)], t, "#2DD4BF", { width: 2.5, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.73, 0.25).x, toPx(0.73, 0.25).y, "Expansion Applied ✓", "#2DD4BF");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.39, 0.5), toPx(0.61, 0.5)], t, "#A78BFA", { width: 2.4, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.5, 0.25).x, toPx(0.5, 0.25).y, pNorm < 0.5 ? "Measured < Calculated" : "Width Balanced ✓", pNorm < 0.5 ? "#FBBF24" : "#2DD4BF");
      }
    }
  },

  "p5-t2": {
    topicId: "p5-t2",
    simId: "p5-pont-drawbacks",
    imageUrl: "./src/assets/images/pont_analysis_drawbacks_1796859942986.jpg",
    supportsXray: false,
    imageAlt: "Missing maxillary lateral incisors and peg-shaped lateral on left, skeletal mal-relationship and supporting bone on center, and patient natural arch form balance on right",
    hudTitleAr: "عيوب ومحددات تحليل بونت (1 إلى 6 والخلاصة)",
    hudBadgeEn: "Missing/Peg Laterals · French Sample · Skeletal & Bone Limits",
    interactiveParam: {
      labelAr: "الانتقال من أخطاء مؤشر بونت إلى الدليل الحقيقي لقوس المريض:",
      minLabel: "عيوب الحساب 1–6",
      maxLabel: "الدليل النهائي (Original Arch)",
      defaultVal: 25,
      formatReadout: (v) =>
        v < 45
          ? { text: `تحذير عيوب تحليل بونت (${Math.round(v)}%) ⚠️`, tone: "warn" }
          : v <= 75
          ? { text: `مراعاة العظم الساند وحدود الفك السفلي (${Math.round(v)}%)`, tone: "info" }
          : { text: `الاعتماد على Original Arch Form للمريض ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.18, y: 0.84 },
      p1: { x: 0.82, y: 0.84 },
      handleLabel: "اسحب للدليل النهائي ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "فقدان القاطع الجانبي العلوي",
        titleEn: "Maxillary Laterals Most Commonly Missing",
        descIq: "القواطع الجانبية العلوية (Maxillary laterals) هي أكثر الأسنان فقداناً خلقياً فإذا كانت مفقودة (missing) يتعطل حساب SI.",
        syncKeywords: ["Maxillary laterals", "missing"],
        posPct: { x: 13.5, y: 29 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "القاطع الوتدي (Peg Shaped Lateral)",
        titleEn: "Morphogenetic Alteration · Peg Lateral",
        descIq: "تتعرض القواطع الجانبية لتغير شكلي مثل الـ 'peg' shaped lateral فتصغر قيمتها وتعطي حسابات غير صحيحة.",
        syncKeywords: ["'peg' shaped lateral"],
        posPct: { x: 18.5, y: 66 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الخلل الهيكلي والعظم الساند والسفلي",
        titleEn: "Skeletal, Supporting Bone & Mandible Limits",
        descIq: "بونت مأخوذ من French population ولا يحسب الـ skeletal mal-relationships ولا العلاقة مع الـ supporting bone وصعوبة توسيع الـ mandibular dimensions.",
        syncKeywords: ["French population", "skeletal mal-relationships", "supporting bone", "mandibular dimensions"],
        posPct: { x: 50, y: 63 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الدليل النهائي: قوس المريض الأصلي",
        titleEn: "Ultimate Guide · Original Arch Form",
        descIq: "القاعدة الحاسمة: شكل القوس الأصلي للفك السفلي والعلوي للمريض (patient's original mandibular and maxillary arch form) هو الدليل النهائي.",
        syncKeywords: ["original mandibular and maxillary arch form", "ultimate guide"],
        posPct: { x: 82, y: 50 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-draw-1",
        labelAr: "1. العيب 1: فقدان القاطع الجانبي العلوي",
        badgeEn: "Drawback 1 · Missing Maxillary Laterals",
        duration: 8,
        focus: { cx: 0.18, cy: 0.34, scale: 1.52 },
        spotlight: { x: 0.18, y: 0.31, r: 0.21 },
        highlightTargetId: "t1",
        defaultParam: 15,
        seeIq: "الفراغات الدائرية الحمراء يمين ويسار القواطع المركزية بالقالب الأيسر توضح الغياب الخلقي للقواطع الجانبية.",
        whyIq: "بما إن بونت يعتمد على مجموع 4 قواطع علوية ففقدان الـ maxillary laterals يخلي التحليل عاجز عن التطبيق المباشر.",
        tipIq: "العيب 1: القواطع الجانبية العلوية هي أكثر الأسنان فقداناً من التجويف الفموي.",
        tipEn: "1. Maxillary laterals are the teeth most commonly missing from the oral cavity.",
        drawCue: "missing"
      },
      {
        id: "sc-draw-2",
        labelAr: "2. العيب 2: القاطع الوتدي Peg Lateral",
        badgeEn: "Drawback 2 · Peg Shaped Lateral",
        duration: 8,
        focus: { cx: 0.185, cy: 0.64, scale: 1.62 },
        spotlight: { x: 0.185, y: 0.65, r: 0.16 },
        highlightTargetId: "t2",
        defaultParam: 20,
        seeIq: "السن المخروطي الصغير أسفل اليسار يوريك تغير الشكل التكويني للقواطع الجانبية المعروف بالـ peg shaped lateral.",
        whyIq: "حجم الـ peg lateral أصغر بهواي من الطبيعي فيقلل مجموع SI بالخطأ ويقترح عرض قوس أضيق من الواقع!",
        tipIq: "العيب 2: قد تصاب القواطع الجانبية بتغير شكلي تكويني مثل 'peg' shaped lateral.",
        tipEn: "2. Maxillary laterals may undergo morphogenetic alteration like 'peg' shaped lateral.",
        drawCue: "peg"
      },
      {
        id: "sc-draw-3",
        labelAr: "3. العيب 3: اشتقاق من عينة فرنسية فقط",
        badgeEn: "Drawback 3 · French Population Sample",
        duration: 8,
        focus: { cx: 0.45, cy: 0.5, scale: 1.25 },
        spotlight: { x: 0.35, y: 0.5, r: 0.28 },
        highlightTargetId: "t3",
        defaultParam: 30,
        seeIq: "العينة القياسية الأصلية التي اشتُق منها المؤشر تعكس خصائص شعب واحد فقط وليس تنوع الأعراق كلها.",
        whyIq: "تختلف نسبة حجم الأسنان لعرض الفك بين الشعوب؛ ما يناسب السكان الفرنسيين (French population) قد لا يطابق مرضى آخرين.",
        tipIq: "العيب 3: هذا التحليل مشتق حصراً من قوالب السكان الفرنسيين (French population).",
        tipEn: "3. This analysis is derived solely from the casts of the French population.",
        drawCue: "french"
      },
      {
        id: "sc-draw-4",
        labelAr: "4. العيب 4: إهمال المشاكل الهيكلية",
        badgeEn: "Drawback 4 · Skeletal Mal-Relationships",
        duration: 8,
        focus: { cx: 0.5, cy: 0.48, scale: 1.48 },
        spotlight: { x: 0.51, y: 0.5, r: 0.23 },
        highlightTargetId: "t3",
        defaultParam: 40,
        seeIq: "المقطع الوسطي الشفاف يكشف العظم الفكي العلوي والسفلي وعلاقتهما الهيكلية ببعض خلف الأسنان.",
        whyIq: "بونت ينظر فقط لعرض الأسنان ولا يأخذ بالحسبان الـ skeletal mal-relationships بين عظم الفك العلوي وعظم الفك السفلي.",
        tipIq: "العيب 4: لا يأخذ مؤشر بونت العلاقات الهيكلية غير المتناسقة (skeletal mal-relationships) بعين الاعتبار.",
        tipEn: "4. It does not take skeletal mal-relationships into consideration.",
        drawCue: "skeletal"
      },
      {
        id: "sc-draw-5",
        labelAr: "5. العيب 5: صعوبة توسيع الفك السفلي",
        badgeEn: "Drawback 5 · Mandibular Dimensions",
        duration: 8,
        focus: { cx: 0.5, cy: 0.62, scale: 1.55 },
        spotlight: { x: 0.5, y: 0.62, r: 0.21 },
        highlightTargetId: "t3",
        defaultParam: 55,
        seeIq: "الضوء ينزل لعظم الفك السفلي المصمت نسبياً بالوسط واللي يتطلب تطابقه مع العلوي لإطباق متوازن.",
        whyIq: "حتى لو وسعنا الفك العلوي بسهولة تبقى زيادة أبعاد الفك السفلي (mandibular dimensions) أصعب بكثير للحفاظ على التوازن الإطباقي.",
        tipIq: "العيب 5: من الأصعب بكثير تحقيق الأبعاد المقابلة بالفك السفلي الضرورية لإطباق متوازن.",
        tipEn: "5. More difficult to achieve corresponding mandibular dimensions necessary to maintain balanced occlusal relationship.",
        drawCue: "mandible"
      },
      {
        id: "sc-draw-6",
        labelAr: "6. العيب 6: علاقة الأسنان بالعظم الساند",
        badgeEn: "Drawback 6 · Supporting Bone Limits",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.58 },
        spotlight: { x: 0.5, y: 0.48, r: 0.22 },
        highlightTargetId: "t3",
        defaultParam: 65,
        seeIq: "شوف جذور الأسنان بالمجسم الشفاف شلون محاطة بعظم الفك الساند لها (supporting bone) وحدود الفك السفلي.",
        whyIq: "مؤشر بونت يركز فقط على قياس الأسنان دون أن يحسب علاقة الأسنان بالعظم الساند لها (supporting bone) ودون أن يحسب صعوبات زيادة أبعاد الفك السفلي.",
        tipIq: "العيب 6: لا يأخذ بالحسبان علاقة الأسنان بالعظم الساند (supporting bone) ولا صعوبات زيادة أبعاد الفك السفلي.",
        tipEn: "6. Does not account for relationship of teeth to supporting bone, or difficulties increasing mandibular dimensions.",
        drawCue: "bone"
      },
      {
        id: "sc-draw-conclusion",
        labelAr: "7. الخلاصة الذهبية: الدليل الحقيقي النهائي",
        badgeEn: "Ultimate Guide · Original Arch Form",
        duration: 8,
        focus: { cx: 0.82, cy: 0.5, scale: 1.48 },
        spotlight: { x: 0.82, y: 0.5, r: 0.23 },
        highlightTargetId: "t4",
        defaultParam: 90,
        seeIq: "المصباح يتوجه نحو القوالب المتوازنة بأقصى اليمين اللي تمثل شكل القوس الأصلي الطبيعي للمريض.",
        whyIq: "بدلاً من إجبار المريض على أرقام معادلة بونت يجب أن نعتمد على شكل القوس الأصلي للفكين كمرجع أسمى للعلاج.",
        tipIq: "الخلاصة الامتحانية: شكل القوس الأصلي السفلي والعلوي للمريض هو الـ ultimate guide لعرض القوس وليس قيم بونت.",
        tipEn: "Patient's original mandibular and maxillary arch form should be considered as ultimate guide for arch width rather than Pont's index.",
        drawCue: "ultimate"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      if (cue === "missing") {
        h2.drawShockRings(ctx, toPx(0.135, 0.29).x, toPx(0.135, 0.29).y, t, 20, "#FB7185");
        h2.drawShockRings(ctx, toPx(0.23, 0.29).x, toPx(0.23, 0.29).y, t, 20, "#FB7185");
      } else if (cue === "peg") {
        h2.drawShockRings(ctx, toPx(0.185, 0.66).x, toPx(0.185, 0.66).y, t, 26, "#FBBF24");
        h2.drawCanvasPill(ctx, toPx(0.185, 0.82).x, toPx(0.185, 0.82).y, "Peg Shaped Lateral", "#FBBF24");
      } else if (cue === "skeletal" || cue === "mandible" || cue === "bone") {
        h2.drawFixedGuide(ctx, toPx(0.41, 0.36), toPx(0.61, 0.36), "Supporting Bone Boundary", "#38BDF8", true);
        h2.drawFixedGuide(ctx, toPx(0.41, 0.64), toPx(0.61, 0.64), "Mandibular Expansion Limit", "#FB7185", true);
      } else if (cue === "ultimate") {
        h2.drawShockRings(ctx, toPx(0.82, 0.5).x, toPx(0.82, 0.5).y, t, 32, "#2DD4BF");
        h2.drawCanvasPill(ctx, toPx(0.82, 0.24).x, toPx(0.82, 0.24).y, "Ultimate Guide: Original Arch ✓", "#2DD4BF");
      } else {
        h2.drawCanvasPill(ctx, toPx(0.34, 0.22).x, toPx(0.34, 0.22).y, "French Population Only", "#FBBF24");
      }
    }
  },

  "p5-t3": {
    topicId: "p5-t3",
    simId: "p5-linder-harth",
    imageUrl: "./src/assets/images/linder_harth_index_1796860349765.jpg",
    supportsXray: false,
    imageAlt: "Calipers measuring mesiodistal width of four maxillary incisors on left, occlusal plaster cast with premolar (85) and molar (64) reference bars at center, and dual upper casts comparing Pont vs Linder Harth premolar formula variation on right",
    hudTitleAr: "مؤشر ليندر هارث وتعديل معادلة الضواحك (Linder Harth Index)",
    hudBadgeEn: "SI × 100 / 85 · SI × 100 / 64 · Mesiodistal SI",
    interactiveParam: {
      labelAr: "مقارنة معادلة ليندر هارث (85) مع بونت (80):",
      minLabel: "قياس SI الأمامي",
      maxLabel: "حساب الضواحك 85 والأرحاء 64",
      defaultVal: 55,
      formatReadout: (v) =>
        v < 38
          ? { text: `قياس مجموع القواطع SI بالمليمتر (${Math.round(v)}%)`, tone: "info" }
          : v <= 74
          ? { text: `مقام الضواحك الجديد 85 ومقام الأرحاء الثابت 64 ✓`, tone: "ok" }
          : { text: `مقارنة تعديل ليندر هارث مع بونت (${Math.round(v)}%)`, tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.42, y: 0.415 },
      p1: { x: 0.58, y: 0.415 },
      handleLabel: "اسحب عرض الضواحك (85) ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "مجموع عرض الـ Mesial والـ Distal للقواطع (SI)",
        titleEn: "Sum of Mesiodistal Width of Incisors",
        descIq: "الحرفان SI يمثلان مجموع العرض بين الـ Mesial والـ Distal للقواطع (Sum of mesiodistal width of incisors) باستخدام الفرجار.",
        syncKeywords: ["Sum of mesiodistal width of incisors", "SI"],
        posPct: { x: 18.5, y: 47 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "قيمة الضواحك المحسوبة (SI × 100 / 85)",
        titleEn: "Calculated Premolar Value: SI x 100/ 85",
        descIq: "في مؤشر ليندر هارث تُحسب القيمة المتوقعة لمنطقة الضواحك بالمعادلة: SI × 100 تقسيم 85 بدلاً من 80 عند بونت.",
        syncKeywords: ["SI x 100/ 85"],
        posPct: { x: 50, y: 41.5 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "قيمة الأرحاء المحسوبة (SI × 100 / 64)",
        titleEn: "Calculated Molar Value: SI x 100/ 64",
        descIq: "أما القيمة المتوقعة لمنطقة الأرحاء في مؤشر ليندر هارث فتُحسب بالمعادلة: SI × 100 تقسيم 64 دون تغيير عن بونت.",
        syncKeywords: ["SI x 100/ 64"],
        posPct: { x: 50, y: 55.5 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "التعديل في المعادلة عن تحليل بونت",
        titleEn: "Linder Harth · Variation in the Formula",
        descIq: "قدّم Linder Harth تحليلاً شبيهاً جداً بتحليل بونت لكنه أجرى تعديلاً بالمعادلة (variation in the formula) لحساب قيم الضواحك والأرحاء.",
        syncKeywords: ["Linder Harth", "variation in the formula"],
        posPct: { x: 82.5, y: 47 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-lh-overview",
        labelAr: "1. النظرة الشاملة لمؤشر ليندر هارث",
        badgeEn: "Linder Harth Index Overview",
        duration: 8,
        focus: { cx: 0.5, cy: 0.48, scale: 1 },
        spotlight: { x: 0.5, y: 0.48, r: 0.43 },
        highlightTargetId: "t4",
        defaultParam: 50,
        seeIq: "على اليسار قياس عرض القواطع بالفرجار وبالوسط مسافتا الضواحك والأرحاء على الفك العلوي وباليمين مقارنة نتيجتي القوسين.",
        whyIq: "مؤشر Linder Harth مشابه جداً لتحليل Pont لكنه أجرى تعديلاً في المعادلة لحساب القيمة المحسوبة للضواحك والأرحاء (بتغيير مقام الضواحك إلى 85 وإبقاء مقام الأرحاء 64).",
        tipIq: "اقترح Linder Harth تحليلاً مشابهاً جداً لتحليل بونت مع تغيير في المعادلة.",
        tipEn: "Linder Harth proposed an analysis, which is very similar to Pont's analysis.",
        drawCue: "overview"
      },
      {
        id: "sc-lh-si",
        labelAr: "2. قياس مجموع عرض القواطع (SI)",
        badgeEn: "SI = Mesiodistal Width of Incisors",
        duration: 8,
        focus: { cx: 0.185, cy: 0.48, scale: 1.52 },
        spotlight: { x: 0.185, y: 0.48, r: 0.22 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "المصباح يركز على الفرجار المدبب وهو يقيس العرض بين الـ Mesial والـ Distal (mesiodistal width) للقواطع العلوية الأربعة على القالب الأيسر.",
        whyIq: "يمثل الرمز SI مجموع العرض بين الـ Mesial والـ Distal للقواطع (Sum of mesiodistal width of incisors) وهو الرقم الذي يُضرب في 100 ويُقسم على 85 للضواحك أو على 64 للأرحاء.",
        tipIq: "حيث إن SI يساوي مجموع العرض بين الـ Mesial والـ Distal للقواطع (Sum of mesiodistal width of incisors).",
        tipEn: "Where, SI = Sum of mesiodistal width of incisors.",
        drawCue: "si"
      },
      {
        id: "sc-lh-cpv-85",
        labelAr: "3. معادلة الضواحك المعدلة (÷ 85)",
        badgeEn: "CPV = SI x 100/ 85",
        duration: 8,
        focus: { cx: 0.5, cy: 0.42, scale: 1.58 },
        spotlight: { x: 0.5, y: 0.415, r: 0.19 },
        highlightTargetId: "t2",
        defaultParam: 55,
        seeIq: "الضوء يتركز على الخط العرضي الأمامي الممتد بين الضاحكين الأولين في القالب الوسطي لإيضاح منطقة قياس الضواحك.",
        whyIq: "هذا هو التعديل الجوهري: بدل القسمة على 80 مثل بونت يقسم ليندر هارث على 85 لحساب قيمة الضواحك (SI × 100 ÷ 85).",
        tipIq: "تُحسب قيمة الضواحك المتوقعة عند ليندر هارث بالمعادلة: SI × 100 تقسيم 85.",
        tipEn: "The calculated premolar value is determined using the formula: SI x 100/ 85.",
        drawCue: "cpv85"
      },
      {
        id: "sc-lh-cmv-64",
        labelAr: "4. معادلة الأرحاء الثابتة (÷ 64)",
        badgeEn: "CMV = SI x 100/ 64",
        duration: 8,
        focus: { cx: 0.5, cy: 0.55, scale: 1.58 },
        spotlight: { x: 0.5, y: 0.555, r: 0.19 },
        highlightTargetId: "t3",
        defaultParam: 65,
        seeIq: "هسه ينزل التركيز للعارضة الخلفية الأطول الممتدة بين الرحى الأولى اليمنى والرحى الأولى اليسرى.",
        whyIq: "في مؤشر ليندر هارث تبقى معادلة القيمة المحسوبة لمنطقة الأرحاء كما هي عند بونت باستخدام الرقم 64 في المقام (SI × 100 ÷ 64).",
        tipIq: "تُحسب قيمة الأرحاء المتوقعة بالمعادلة: SI × 100 تقسيم 64.",
        tipEn: "The calculated molar value is determined using the formula: SI x 100/ 64.",
        drawCue: "cmv64"
      },
      {
        id: "sc-lh-compare-pont",
        labelAr: "5. الفرق مع بونت: 85 مقابل 80",
        badgeEn: "Variation in Formula · 85 vs 80",
        duration: 8,
        focus: { cx: 0.825, cy: 0.48, scale: 1.46 },
        spotlight: { x: 0.825, y: 0.48, r: 0.24 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "القالبين المتداخلين على اليمين يقارنون الفرق الطفيف بعرض الضواحك عند تغيير المقام من 80 إلى 85.",
        whyIq: "أجرى Linder Harth تعديلاً محدداً في المعادلة (variation in the formula) بحيث غيّر مقام معادلة الضواحك من 80 إلى 85 وأبقى مقام الأرحاء على 64.",
        tipIq: "الفرق الوحيد بين معادلتي بونت وليندر هارث هو مقام الضواحك: 85 عند ليندر هارث مقابل 80 عند بونت.",
        tipEn: "However he made a variation in the formula to determine the calculated premolar and molar value.",
        drawCue: "variation"
      },
      {
        id: "sc-lh-exam-summary",
        labelAr: "6. خلاصة الحفظ للامتحان (85 و 64)",
        badgeEn: "Linder Harth Exam Summary ✓",
        duration: 8,
        focus: { cx: 0.5, cy: 0.48, scale: 1.15 },
        spotlight: { x: 0.5, y: 0.48, r: 0.36 },
        highlightTargetId: "t2",
        defaultParam: 60,
        seeIq: "خطا القياس العرضيان بالوسط يربطان بين القواطع الأربعة باليسار والمقارنة النهائية باليمين.",
        whyIq: "بالامتحان تذكر: Pont (80 / 64) بينما Linder Harth (85 / 64) وكلاهما يعتمدان على SI في البسط.",
        tipIq: "احفظها بثبات: Linder Harth = ضواحك (SI × 100 / 85) وأرحاء (SI × 100 / 64).",
        tipEn: "Premolar: SI x 100/ 85 · Molar: SI x 100/ 64 · SI = Sum of mesiodistal width of incisors.",
        drawCue: "summary"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      if (cue === "si") {
        h2.drawFixedGuide(ctx, toPx(0.138, 0.46), toPx(0.232, 0.46), "SI (4 Incisors)", "#38BDF8", false);
        const p = toPx(0.185, 0.47);
        h2.drawShockRings(ctx, p.x, p.y, t, 22, "#38BDF8");
      } else if (cue === "cpv85") {
        h2.drawFixedGuide(ctx, toPx(0.415, 0.415), toPx(0.585, 0.415), "CPV = SI × 100 / 85", "#FBBF24", false);
      } else if (cue === "cmv64") {
        h2.drawFixedGuide(ctx, toPx(0.4, 0.555), toPx(0.6, 0.555), "CMV = SI × 100 / 64", "#2DD4BF", false);
      } else if (cue === "variation") {
        h2.drawFlowTrack(ctx, [toPx(0.825, 0.34), toPx(0.825, 0.58)], t, "#A78BFA", { width: 2.6, reciprocate: true, showTip: true });
        const p = toPx(0.825, 0.2);
        h2.drawCanvasPill(ctx, p.x, p.y, "80 (Pont) -> 85 (Linder Harth)", "#A78BFA");
      } else {
        h2.drawFixedGuide(ctx, toPx(0.42, 0.415), toPx(0.58, 0.415), "÷ 85 (Premolar)", "#FBBF24", true);
        h2.drawFixedGuide(ctx, toPx(0.405, 0.555), toPx(0.595, 0.555), "÷ 64 (Molar)", "#2DD4BF", true);
      }
    }
  },

  "p6-t1": {
    topicId: "p6-t1",
    simId: "p6-bolton",
    imageUrl: "./src/assets/images/bolton_tooth_ratio_1796860350105.jpg",
    supportsXray: false,
    imageAlt: "Maxillary and mandibular plaster casts measured with calipers on left, tooth size disproportion causing altered overjet and inter-digitation at center, and balanced occlusion with ideal alignment on right",
    hudTitleAr: "تحليل واين أ. بولتون لنسبة حجم الأسنان بين الفكين",
    hudBadgeEn: "Tooth Size Ratio · Disproportion · Inter-digitation",
    interactiveParam: {
      labelAr: "الانتقال من عدم التناسب (Disproportion) إلى التطابق المثالي بعد القلع:",
      minLabel: "عدم التناسب (Disproportion)",
      maxLabel: "تعشيق وإطباق مثالي ✓",
      defaultVal: 50,
      formatReadout: (v) =>
        v < 40
          ? { text: `عدم تناسب بحجم الأسنان بين القوسين (${Math.round(v)}%) ⚠️`, tone: "warn" }
          : v <= 75
          ? { text: `دراسة نسبة الـ Tooth Material وقرار القلع (${Math.round(v)}%)`, tone: "info" }
          : { text: `تعشيق وتغطية وبروز مثالي (Ideal Occlusion) ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.44, y: 0.78 },
      p1: { x: 0.88, y: 0.78 },
      handleLabel: "اسحب من عدم التناسب للتطابق ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "نسبة مادة السن بين القوسين العلوي والسفلي",
        titleEn: "Ratio of Tooth Material · Maxillary & Mandibular",
        descIq: "يقارن تحليل بولتون نسبة مادة السن (ratio of tooth material) بين القوس العلوي والقوس السفلي (maxillary and mandibular arch).",
        syncKeywords: ["ratio of tooth material", "maxillary and mandibular arch"],
        posPct: { x: 18.5, y: 48 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "تحديد عدم التناسب (Disproportion)",
        titleEn: "Tooth Size Disproportion",
        descIq: "يساعد تحليل بولتون على تحديد عدم التناسب (disproportion) بين حجم الأسنان العلوية وحجم الأسنان السفلية.",
        syncKeywords: ["disproportion"],
        posPct: { x: 52, y: 51 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "قرار القلع والتعشيق المثالي (Inter-digitation)",
        titleEn: "Extraction & Ideal Inter-digitation",
        descIq: "يتم قلع سن واحد أو عدة أسنان (extraction of one tooth or several teeth) وفق نسبة الأسنان للوصول إلى تعشيق مثالي (ideal inter-digitation).",
        syncKeywords: ["extraction of one tooth or several teeth", "ideal inter-digitation"],
        posPct: { x: 77, y: 50 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "البروز والتغطية والترتيب المثالي",
        titleEn: "Over Jet, Overbite & Alignment of Teeth",
        descIq: "يهدف اختيار القلع حسب نسبة بولتون لتحقيق بروز أفقي مثالي (over jet) وتغطية عمودية مثالية (overbite) وترتيب مثالي للأسنان (alignment of teeth).",
        syncKeywords: ["over jet", "overbite", "alignment of teeth"],
        posPct: { x: 89, y: 49 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-bolton-overview",
        labelAr: "1. النظرة الشاملة لتحليل بولتون",
        badgeEn: "Wayne A. Bolton Analysis Overview",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.43 },
        highlightTargetId: "t1",
        defaultParam: 50,
        seeIq: "على اليسار قياس عرض الأسنان بالفرجار بين العلوي والسفلي وبالوسط عدم التناسب الإطباقي وباليمين التعشيق المثالي بعد الموازنة.",
        whyIq: "بعكس بونت اللي يقارن القواطع بعرض العظم بولتون يقارن حجم الأسنان العلوية نفسها مع حجم الأسنان السفلية.",
        tipIq: "يساعد تحليل بولتون في تحديد عدم التناسب بين حجم الأسنان العلوية والسفلية.",
        tipEn: "Bolton's analysis helps to determine the disproportion between the size of the maxillary and mandibular teeth.",
        drawCue: "overview"
      },
      {
        id: "sc-bolton-ratio",
        labelAr: "2. قياس نسبة مادة السن بين القوسين",
        badgeEn: "Ratio of Tooth Material Between Arches",
        duration: 8,
        focus: { cx: 0.185, cy: 0.5, scale: 1.5 },
        spotlight: { x: 0.185, y: 0.49, r: 0.23 },
        highlightTargetId: "t1",
        defaultParam: 35,
        seeIq: "الفرجار على اليسار يقيس عرض الأسنان العلوية في القوس العلوي ويقارنه بعرض الأسنان السفلية في القوس السفلي المفتوح تحته مباشرة.",
        whyIq: "حتى تتعشق الأسنان العلوية والسفلية بانتظام لازم تكون نسبة مادة السن (ratio of tooth material) بين القوسين متوازنة وبناءً عليها يتحدد قرار القلع.",
        tipIq: "يجب أن يستند القلع إلى نسبة مادة السن بين القوس العلوي والقوس السفلي.",
        tipEn: "Ratio of tooth material between the maxillary and mandibular arch.",
        drawCue: "ratio"
      },
      {
        id: "sc-bolton-disproportion",
        labelAr: "3. كشف عدم التناسب (Disproportion)",
        badgeEn: "Maxillary-Mandibular Disproportion",
        duration: 8,
        focus: { cx: 0.52, cy: 0.51, scale: 1.52 },
        spotlight: { x: 0.51, y: 0.51, r: 0.22 },
        highlightTargetId: "t2",
        defaultParam: 22,
        seeIq: "المجسم الوسطي يوضح كيف يسبب فرق حجم الأسنان اختلالاً في الإطباق الأمامي والخلفي رغم تلاصق الفكين.",
        whyIq: "إذا كانت أسنان أحد الفكين أعرض من المقابل الها بالفك الثاني يظهر الـ disproportion ويمنع تطابق القمة مع الوهدة.",
        tipIq: "الهدف الجوهري لتحليل بولتون هو كشف عدم التناسب (disproportion) بين حجم الأسنان العلوية والسفلية.",
        tipEn: "Determine the disproportion between the size of the maxillary and mandibular teeth.",
        drawCue: "disproportion"
      },
      {
        id: "sc-bolton-extraction",
        labelAr: "4. قرار القلع للوصول للتعشيق المثالي",
        badgeEn: "Extraction -> Ideal Inter-digitation",
        duration: 8,
        focus: { cx: 0.77, cy: 0.5, scale: 1.55 },
        spotlight: { x: 0.77, y: 0.5, r: 0.21 },
        highlightTargetId: "t3",
        defaultParam: 80,
        seeIq: "الضوء يتجه للجهة الجانبية الخلفية من القالب الأيمن حيث تتداخل الحدبات العلوية والسفلية بتعشيق متناغم.",
        whyIq: "أشار بولتون إلى أن قلع سن أو عدة أسنان يجب أن يعتمد على هذه النسبة لكي نحصل على ideal inter-digitation.",
        tipIq: "قلع سن أو عدة أسنان يجب أن يتم حسب نسبة مادة السن لتحقيق تعشيق مثالي (ideal inter-digitation).",
        tipEn: "Extraction of one tooth or several teeth should be done according to the ratio of tooth material, to get ideal inter-digitation.",
        drawCue: "interdigitation"
      },
      {
        id: "sc-bolton-overjet-bite",
        labelAr: "5. البروز والتغطية والترتيب المثالي",
        badgeEn: "Over Jet, Overbite & Alignment",
        duration: 8,
        focus: { cx: 0.87, cy: 0.49, scale: 1.58 },
        spotlight: { x: 0.88, y: 0.49, r: 0.19 },
        highlightTargetId: "t4",
        defaultParam: 92,
        seeIq: "هسه ينور المصباح المنطقة الأمامية من القالب الأيمن مبيناً استقرار القواطع العلوية فوق السفلية بانتظام تام.",
        whyIq: "إلى جانب التعشيق الخلفي يضمن توازن بولتون تحقيق ثلاث نتائج أمامية حاسمة: over jet و overbite و alignment of teeth.",
        tipIq: "النتائج الأربع النهائية لتحليل بولتون هي: ideal inter-digitation و over jet و overbite و alignment of teeth.",
        tipEn: "To get ideal inter-digitation, over jet, overbite and alignment of teeth.",
        drawCue: "anterior"
      },
      {
        id: "sc-bolton-compare-pont",
        labelAr: "6. خلاصة المقارنة: بولتون مقابل بونت",
        badgeEn: "Bolton vs Pont Summary ✓",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.15 },
        spotlight: { x: 0.5, y: 0.5, r: 0.37 },
        highlightTargetId: "t2",
        defaultParam: 65,
        seeIq: "السهم المتدفق يربط بين فحص نسبة الأسنان باليسار والنتيجة الإطباقية المتوازنة باليمين.",
        whyIq: "امتحانياً: بونت وليندر هارث يحددان عرض القوس والتوسيع (lateral expansion) أما بولتون فيكشف الـ disproportion ويوجه القلع.",
        tipIq: "بولتون = نسبة حجم الأسنان العلوية للسفلية وتحديد القلع للوصول لتعشيق و overjet و overbite مثاليين.",
        tipEn: "Bolton's analysis: tooth size disproportion -> guided extraction -> ideal inter-digitation, over jet, overbite & alignment.",
        drawCue: "summary"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      if (cue === "ratio") {
        h2.drawFixedGuide(ctx, toPx(0.145, 0.41), toPx(0.225, 0.41), "Maxillary Material", "#38BDF8", false);
        h2.drawFixedGuide(ctx, toPx(0.145, 0.62), toPx(0.225, 0.62), "Mandibular Material", "#2DD4BF", false);
      } else if (cue === "disproportion") {
        const p = toPx(0.56, 0.5);
        h2.drawShockRings(ctx, p.x, p.y, t, 25, "#FB7185");
        h2.drawCanvasPill(ctx, toPx(0.51, 0.23).x, toPx(0.51, 0.23).y, "Tooth Size Disproportion", "#FB7185");
      } else if (cue === "interdigitation") {
        h2.drawFlowTrack(ctx, [toPx(0.71, 0.51), toPx(0.83, 0.51)], t, "#2DD4BF", { width: 2.5, reciprocate: true, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.77, 0.23).x, toPx(0.77, 0.23).y, "Ideal Inter-digitation ✓", "#2DD4BF");
      } else if (cue === "anterior") {
        const p = toPx(0.89, 0.49);
        h2.drawShockRings(ctx, p.x, p.y, t, 24, "#FBBF24");
        h2.drawCanvasPill(ctx, toPx(0.86, 0.23).x, toPx(0.86, 0.23).y, "Overjet · Overbite · Alignment ✓", "#FBBF24");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.32, 0.5), toPx(0.68, 0.5)], t, "#38BDF8", { width: 2.4, pulseCount: 2, showTip: true });
      }
    }
  },

  "p6-t2": {
    topicId: "p6-t2",
    simId: "p6-kesling-setup",
    imageUrl: "./src/assets/images/kesling_diagnostic_setup_1796860350185.jpg",
    supportsXray: false,
    imageAlt: "Extra set of trimmed white plaster study models with fine saw on left, individual teeth along with their alveolar process sectioned off vertically at center, and teeth replaced back in wax in desired final position on right",
    hudTitleAr: "التصفيف التشخيصي لكيسلينغ (Kesling Diagnostic Set-Up)",
    hudBadgeEn: "Extra Study Models · Saw Sectioning · Final Position",
    interactiveParam: {
      labelAr: "مراحل عمل التصفيف التشخيصي من النسخة الإضافية إلى الصف النهائي:",
      minLabel: "طقم إضافي + منشار",
      maxLabel: "الموقع النهائي بالشمع ✓",
      defaultVal: 50,
      formatReadout: (v) =>
        v < 38
          ? { text: `تجهيز طقم إضافي (Extra Set) والمنشار (${Math.round(v)}%)`, tone: "info" }
          : v <= 72
          ? { text: `فصل كل سن مع الـ Alveolar Process بالمنشار (${Math.round(v)}%)`, tone: "warn" }
          : { text: `إرجاع الأسنان للموقع النهائي المطلوب بالشمع ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.17, y: 0.82 },
      p1: { x: 0.83, y: 0.82 },
      handleLabel: "اسحب مراحل التصفيف ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "طقم إضافي من القوالب المقصصوصة",
        titleEn: "Kesling, HD · Extra Set of Study Models",
        descIq: "قدّم Kesling HD التصفيف التشخيصي الذي يُصنع من طقم إضافي من قوالب الدراسة المقصصوصة (extra set of trimmed study models).",
        syncKeywords: ["Kesling, HD", "extra set of trimmed study models"],
        posPct: { x: 17, y: 48 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "القص باستخدام المنشار (Saw)",
        titleEn: "Sectioned Off Using a Saw",
        descIq: "يتم قص الأسنان الفردية وفصلها من القالب الجبسي الإضافي باستخدام منشار دقيق (using a saw).",
        syncKeywords: ["using a saw"],
        posPct: { x: 12, y: 69 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "فصل السن الفردي مع النتوء السنخي",
        titleEn: "Individual Teeth & Alveolar Process Sectioned",
        descIq: "تُفصل الأسنان الفردية مع نتوئها العظمي السنخي (individual teeth along with their alveolar process) وتُقطع عن القالب.",
        syncKeywords: ["individual teeth along with their alveolar process", "sectioned off"],
        posPct: { x: 50, y: 43 },
        color: "#A78BFA"
      },
      {
        id: "t4",
        labelAr: "إرجاعها بالموقع النهائي المطلوب",
        titleEn: "Simulates Movements · Desired Final Position",
        descIq: "يُعاد تثبيت الأسنان بالشمع في الموقع النهائي المطلوب (desired final position) لمحاكاة حركات الأسنان (simulates various tooth movements).",
        syncKeywords: ["simulates various tooth movements", "desired final position"],
        posPct: { x: 82.5, y: 51 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-kesling-intro",
        labelAr: "1. النظرة الشاملة لتصفيف كيسلينغ",
        badgeEn: "Kesling Diagnostic Set-Up Overview",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.43 },
        highlightTargetId: "t1",
        defaultParam: 50,
        seeIq: "تشوف بالصورة ثلاث مراحل متسلسلة: طقم قوالب ومنشار باليسار ثم أسنان مقطوعة عمودياً بالوسط ثم إعادة صفها بالشمع الوردي باليمين.",
        whyIq: "ابتكر Kesling HD هذه الطريقة لتجربة خطة العلاج على الجبس ومحاكاة حركات الأسنان قبل البدء بعلاج المريض.",
        tipIq: "قدم Kesling HD التصفيف التشخيصي لمحاكاة حركات الأسنان وتخطيط العلاج.",
        tipEn: "Kesling, HD introduced the diagnostic set-up which is made from an extra set of trimmed study models.",
        drawCue: "overview"
      },
      {
        id: "sc-kesling-extra-set",
        labelAr: "2. العمل على طقم إضافي وليس الأصلي",
        badgeEn: "Extra Set of Trimmed Study Models",
        duration: 8,
        focus: { cx: 0.17, cy: 0.48, scale: 1.52 },
        spotlight: { x: 0.17, y: 0.48, r: 0.21 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "الضوء ينور القالبين البيضاويين السليمين على اليسار وهما نسخة إضافية كاملة من قوالب الدراسة المقصصوصة قبل تقطيعها.",
        whyIq: "لا نقطع القالب التشخيصي الأصلي المحفوظ كسجل بل نعمل حصراً على طقم إضافي (extra set of trimmed study models).",
        tipIq: "الشرط الأساسي: يُصنع التصفيف التشخيصي من نسخة إضافية مقصوصة من قوالب الدراسة.",
        tipEn: "Made from an extra set of trimmed study models.",
        drawCue: "extra"
      },
      {
        id: "sc-kesling-saw",
        labelAr: "3. أداة القص: المنشار الدقيق (Saw)",
        badgeEn: "Sectioning Using a Saw",
        duration: 8,
        focus: { cx: 0.14, cy: 0.66, scale: 1.58 },
        spotlight: { x: 0.12, y: 0.67, r: 0.19 },
        highlightTargetId: "t2",
        defaultParam: 32,
        seeIq: "النور ينزل للمنشار الدقيق بأسفل اليسار الموضوع بجانب قاعدة القالب الإضافي لبدء فصل الأسنان الفردية.",
        whyIq: "المنشار (saw) هو الأداة المستخدمة لقص وفصل كل سن مع النتوء السنخي الخاص به عن القالب بدقة تمهيداً لإعادة ترتيبه.",
        tipIq: "تُفصل الأسنان وتُقطع من القالب باستخدام منشار (using a saw).",
        tipEn: "Sectioned off from the model using a saw.",
        drawCue: "saw"
      },
      {
        id: "sc-kesling-sectioned",
        labelAr: "4. قص الأسنان مع الـ Alveolar Process",
        badgeEn: "Individual Teeth + Alveolar Process",
        duration: 8,
        focus: { cx: 0.5, cy: 0.51, scale: 1.5 },
        spotlight: { x: 0.5, y: 0.5, r: 0.24 },
        highlightTargetId: "t3",
        defaultParam: 55,
        seeIq: "القالب الوسطي المائل يبين الشقوق العمودية التي فصلت كل سن مع قطعة العظم السنخي تحته كأجزاء مستقلة.",
        whyIq: "المهم امتحانياً إننا لا نقص التاج وحده بل نقص الأسنان الفردية مع النتوء السنخي المحيط بها (individual teeth along with their alveolar process).",
        tipIq: "تُقطع الأسنان الفردية مع النتوء السنخي الخاص بها وتُفصل عن القالب بالمنشار.",
        tipEn: "The individual teeth along with their alveolar process are sectioned off from the model using a saw.",
        drawCue: "sectioned"
      },
      {
        id: "sc-kesling-reposition",
        labelAr: "5. إعادة التثبيت بالموقع النهائي المطلوب",
        badgeEn: "Replaced Back in Desired Final Position",
        duration: 8,
        focus: { cx: 0.825, cy: 0.52, scale: 1.52 },
        spotlight: { x: 0.825, y: 0.52, r: 0.22 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "القوس الأيمن يبين الأسنان الفردية بعد قصها وقد أُعيدت إلى القالب ورُصفت بانتظام في الموقع النهائي المرغوب.",
        whyIq: "هنا تكتمل خطوة التصفيف بإرجاع الأسنان المفصولة إلى الموقع النهائي المطلوب (desired final position) لنتأكد من إمكانية تحقيق الترتيب الصحيح.",
        tipIq: "بعد الفصل بالمنشار تُعاد الأسنان إلى الموقع النهائي المرغوب (desired final position).",
        tipEn: "And replaced back in the desired final position.",
        drawCue: "final"
      },
      {
        id: "sc-kesling-simulate",
        labelAr: "6. محاكاة حركات الأسنان وتخطيط العلاج",
        badgeEn: "Simulates Various Tooth Movements ✓",
        duration: 8,
        focus: { cx: 0.66, cy: 0.5, scale: 1.24 },
        spotlight: { x: 0.66, y: 0.5, r: 0.34 },
        highlightTargetId: "t4",
        defaultParam: 90,
        seeIq: "الضوء يربط بين القالب المقطع بالوسط والقالب المصفوف باليمين لمقارنة وضع الأسنان قبل إعادة الترتيب وبعده.",
        whyIq: "يساعد التصفيف التشخيصي طبيب التقويم بتخطيط العلاج لأنه يحاكي مختلف حركات الأسنان المراد إجراؤها للمريض.",
        tipIq: "يساعد الـ diagnostic set-up في الـ treatment planning عبر محاكاة حركات الأسنان المختلفة.",
        tipEn: "Helps the clinician in treatment planning as it simulates various tooth movements, which are to be carried out in the patient.",
        drawCue: "simulate"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      if (cue === "saw") {
        h2.drawFlowTrack(ctx, [toPx(0.05, 0.68), toPx(0.2, 0.72)], t, "#FBBF24", { width: 2.6, reciprocate: true, showTip: true });
      } else if (cue === "sectioned") {
        h2.drawFixedGuide(ctx, toPx(0.495, 0.27), toPx(0.495, 0.46), "Tooth + Alveolar Process", "#A78BFA", true);
        h2.drawFixedGuide(ctx, toPx(0.495, 0.55), toPx(0.495, 0.72), "Sectioned Blocks", "#A78BFA", true);
      } else if (cue === "final" || cue === "simulate") {
        const p = toPx(0.825, 0.51);
        h2.drawShockRings(ctx, p.x, p.y, t, 28, "#2DD4BF");
        h2.drawCanvasPill(ctx, toPx(0.825, 0.28).x, toPx(0.825, 0.28).y, "Desired Final Position ✓", "#2DD4BF");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.28, 0.5), toPx(0.72, 0.5)], t, "#38BDF8", { width: 2.3, pulseCount: 2, showTip: true });
      }
    }
  },

  "p7-t1": {
    topicId: "p7-t1",
    simId: "p7-setup-uses",
    imageUrl: "./src/assets/images/diagnostic_setup_uses_1796860350862.jpg",
    supportsXray: false,
    imageAlt: "Crowded study model with tooth size-arch length discrepancies on left, half-plaster half-wax model demonstrating extraction space and tooth movement effect on occlusion at center, and complete pink-wax aligned diagnostic set-up as motivational tool on right",
    hudTitleAr: "استخدامات التصفيف التشخيصي الثلاثة (Uses of Diagnostic Set-up)",
    hudBadgeEn: "Discrepancies · Extraction Effect · Motivational Tool",
    interactiveParam: {
      labelAr: "الانتقال عبر الاستخدامات الثلاثة من التشخيص إلى تحفيز المريض:",
      minLabel: "1. كشف الازدحام والقلع",
      maxLabel: "3. أداة تحفيز للمريض ✓",
      defaultVal: 50,
      formatReadout: (v) =>
        v < 38
          ? { text: `الاستخدام 1: كشف الاختلافات وتحديد الحاجة للقلع (${Math.round(v)}%)`, tone: "warn" }
          : v <= 72
          ? { text: `الاستخدام 2: معاينة تأثير القلع والحركة على الإطباق (${Math.round(v)}%)`, tone: "info" }
          : { text: `الاستخدام 3: أداة تحفيز للمريض (Motivational Tool) ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.18, y: 0.78 },
      p1: { x: 0.82, y: 0.78 },
      handleLabel: "اسحب بين الاستخدامات 1 إلى 3 ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "اختلافات حجم السن وطول القوس",
        titleEn: "Tooth Size-Arch Length Discrepancies",
        descIq: "يساعد بتخطيط العلاج (treatment planning) برؤية الاختلافات بين حجم السن وطول القوس (tooth size-arch length discrepancies).",
        syncKeywords: ["treatment planning", "tooth size-arch length discrepancies"],
        posPct: { x: 18.5, y: 49 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "تحديد هل القلع مطلوب أم لا",
        titleEn: "Determine Whether Extraction is Required",
        descIq: "من خلال المعاينة البصرية للاختلافات يحدد الطبيب هل القلع مطلوب أم لا (determine whether extraction is required).",
        syncKeywords: ["determine whether extraction is required"],
        posPct: { x: 44.5, y: 49 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "تأثير القلع وحركة الأسنان على الإطباق",
        titleEn: "Effect of Extraction & Movement on Occlusion",
        descIq: "يمكن رؤية تأثير القلع وحركة الأسنان اللاحقة له على الإطباق (effect of extraction and tooth movement on occlusion).",
        syncKeywords: ["effect of extraction and tooth movement", "on occlusion"],
        posPct: { x: 56, y: 49 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "أداة تحفيزية تُظهر التحسن للمريض",
        titleEn: "Motivational Tool · Improvements Shown",
        descIq: "يعمل أيضاً كأداة تحفيزية (motivational tool) إذ يمكن إظهار التحسنات في مواقع الأسنان (improvements in tooth positions) للمريض.",
        syncKeywords: ["motivational tool", "improvements in tooth positions"],
        posPct: { x: 81.5, y: 49 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-uses-overview",
        labelAr: "1. النظرة الشاملة للاستخدامات الثلاثة",
        badgeEn: "Uses of Diagnostic Set-up (1–3)",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        spotlight: { x: 0.5, y: 0.5, r: 0.43 },
        highlightTargetId: "t1",
        defaultParam: 50,
        seeIq: "ثلاث مراحل متجاورة: ازدحام قبل العلاج باليسار ونموذج نصفي يظهر فراغ القلع والإطباق بالوسط والنتيجة النهائية الكاملة بالشمع باليمين.",
        whyIq: "هذه النقاط الثلاث في الصفحة السابعة تلخص الغاية السريرية الكاملة من عمل الـ Diagnostic Set-up.",
        tipIq: "للتصفيف التشخيصي ثلاثة استخدامات رئيسية في تخطيط العلاج ومحاكاة الإطباق وتحفيز المريض.",
        tipEn: "Uses of Diagnostic Set-up: (1) Treatment planning & extraction decision, (2) Occlusion visualization, (3) Motivational tool.",
        drawCue: "overview"
      },
      {
        id: "sc-uses-discrepancies",
        labelAr: "2. الاستخدام 1أ: رؤية Discrepancies وتخطيط العلاج",
        badgeEn: "Use 1a · Treatment Planning & Discrepancies",
        duration: 8,
        focus: { cx: 0.185, cy: 0.49, scale: 1.52 },
        spotlight: { x: 0.185, y: 0.49, r: 0.22 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "القالب الأيسر المزدحم يبرز تزاحم الأسنان الأمامية والأنياب بسبب عدم كفاية طول القوس لحجم الأسنان.",
        whyIq: "الاستخدام الأول يبدأ بمساعدة الطبيب في تخطيط العلاج عبر رؤية الـ tooth size-arch length discrepancies بوضوح ثلاثي الأبعاد.",
        tipIq: "الاستخدام 1: يساعد بتخطيط العلاج لأنه يتيح رؤية اختلافات حجم السن وطول القوس.",
        tipEn: "1. Aids in treatment planning as it helps to visualize tooth size-arch length discrepancies.",
        drawCue: "discrepancy"
      },
      {
        id: "sc-uses-extraction-need",
        labelAr: "3. الاستخدام 1ب: قرار هل القلع مطلوب أم لا",
        badgeEn: "Use 1b · Extraction Required or Not",
        duration: 8,
        focus: { cx: 0.45, cy: 0.49, scale: 1.58 },
        spotlight: { x: 0.445, y: 0.49, r: 0.19 },
        highlightTargetId: "t2",
        defaultParam: 35,
        seeIq: "الضوء يتسلط على النصف الجبسي الأيسر من القالب الوسطي حيث يظهر فراغ قلع الضاحك الأول بوضوح.",
        whyIq: "بعد قياس الازدحام وتجربة صف الأسنان على النموذج نعرف يقيناً هل القلع مطلوب أم غير مطلوب قبل لمس فم المريض.",
        tipIq: "يساعد على تحديد ما إذا كان القلع مطلوباً أم لا (determine whether extraction is required or not).",
        tipEn: "And determine whether extraction is required or not.",
        drawCue: "extraction"
      },
      {
        id: "sc-uses-occlusion-effect",
        labelAr: "4. الاستخدام 2: تأثير القلع والحركة على الإطباق",
        badgeEn: "Use 2 · Extraction Effect on Occlusion",
        duration: 8,
        focus: { cx: 0.55, cy: 0.49, scale: 1.55 },
        spotlight: { x: 0.555, y: 0.49, r: 0.2 },
        highlightTargetId: "t3",
        defaultParam: 60,
        seeIq: "النصف الشمعي الوردي من القالب الوسطي يبين كيفية تطابق الأسنان العلوية والسفلية بعد إغلاق مسافة القلع.",
        whyIq: "الاستخدام الثاني يمكننا من معاينة تأثير القلع وحركة الأسنان التالية له على الـ occlusion النهائي مباشرة.",
        tipIq: "الاستخدام 2: يمكن رؤية تأثير القلع وحركة الأسنان اللاحقة له على الإطباق.",
        tipEn: "2. The effect of extraction and tooth movement following it, on occlusion can be visualized.",
        drawCue: "occlusion"
      },
      {
        id: "sc-uses-motivation",
        labelAr: "5. الاستخدام 3: أداة تحفيزية للمريض",
        badgeEn: "Use 3 · Motivational Tool for Patient",
        duration: 8,
        focus: { cx: 0.815, cy: 0.49, scale: 1.52 },
        spotlight: { x: 0.815, y: 0.49, r: 0.22 },
        highlightTargetId: "t4",
        defaultParam: 88,
        seeIq: "القالب الأيمن المصطف بالكامل يعرض بوضوح التحسن الملموس في مواقع الأسنان وانتظام الإطباق أمام المريض.",
        whyIq: "يعمل الـ diagnostic set-up كأداة تحفيزية (motivational tool) لأننا نستطيع أن نعرض للمريض مباشرة التحسن المتوقع في مواقع أسنانه.",
        tipIq: "الاستخدام 3: يعمل كأداة تحفيزية حيث يمكن إظهار التحسن بمواقع الأسنان للمريض.",
        tipEn: "3. It also acts as a motivational tool as the improvements in tooth positions can be shown to the patient.",
        drawCue: "motivation"
      },
      {
        id: "sc-uses-summary",
        labelAr: "6. خلاصة المحاضرة الثامنة الكاملة ✓",
        badgeEn: "Diagnostic Set-Up Workflow Complete ✓",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.12 },
        spotlight: { x: 0.5, y: 0.5, r: 0.4 },
        highlightTargetId: "t4",
        defaultParam: 92,
        seeIq: "المسار البصري يربط الازدحام المبدئي باليسار بمرحلة اختبار القلع والإطباق بالوسط بالنتيجة النهائية باليمين.",
        whyIq: "هكذا تكتمل منظومة قوالب الدراسة: من النسخ والتهذيب والتحليل الرياضي وصولاً للتصفيف التشخيصي ومحفز المريض.",
        tipIq: "تذكر الاستخدامات الثلاثة: كشف Discrepancies وقرار القلع + تأثير القلع على Occlusion + Motivational tool للمريض.",
        tipEn: "1. Discrepancies & extraction decision · 2. Effect on occlusion · 3. Motivational tool.",
        drawCue: "summary"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const cue = st.scenario.drawCue;
      if (cue === "discrepancy") {
        const p = toPx(0.185, 0.49);
        h2.drawShockRings(ctx, p.x, p.y, t, 26, "#FBBF24");
        h2.drawCanvasPill(ctx, toPx(0.185, 0.23).x, toPx(0.185, 0.23).y, "Arch Length Discrepancies", "#FBBF24");
      } else if (cue === "extraction") {
        const p = toPx(0.445, 0.49);
        h2.drawShockRings(ctx, p.x, p.y, t, 22, "#FB7185");
        h2.drawCanvasPill(ctx, toPx(0.445, 0.23).x, toPx(0.445, 0.23).y, "Extraction Space Test", "#FB7185");
      } else if (cue === "occlusion") {
        h2.drawFlowTrack(ctx, [toPx(0.51, 0.49), toPx(0.62, 0.49)], t, "#38BDF8", { width: 2.5, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.56, 0.23).x, toPx(0.56, 0.23).y, "Effect on Occlusion ✓", "#38BDF8");
      } else if (cue === "motivation") {
        const p = toPx(0.815, 0.49);
        h2.drawShockRings(ctx, p.x, p.y, t, 28, "#2DD4BF");
        h2.drawCanvasPill(ctx, toPx(0.815, 0.23).x, toPx(0.815, 0.23).y, "Motivational Tool ✓", "#2DD4BF");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.28, 0.5), toPx(0.72, 0.5)], t, "#2DD4BF", { width: 2.4, pulseCount: 2, showTip: true });
      }
    }
  }
};

export {
  TOPIC_STUDIOS
};
