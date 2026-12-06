// General Astronomy · 15.3 Fluence and Extragalactic Nature. English from Wikibooks (CC BY-SA 4.0), Arabic translation.
window.PERIAPSIS_CHAPTERS = window.PERIAPSIS_CHAPTERS || {};
window.PERIAPSIS_CHAPTERS["ga-grb-fluence"] = {
  "title": {
    "en": "15.3 Fluence and Extragalactic Nature",
    "ar": "التدفق الزمني والطبيعة خارج المجرية"
  },
  "source": {
    "publisher": "Wikibooks",
    "book": "General Astronomy",
    "url": "https://en.wikibooks.org/wiki/General_Astronomy/Fluence%20and%20Extragalactic%20Nature",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "note": {
    "en": "English is the original from Wikibooks under CC BY-SA 4.0, Arabic is a translation under the same licence. The page's own headings, Fluence, Enlightening Example and A long time ago, In a galaxy far far away, become this section's sections; its references are omitted and its one figure, a sky map of burst positions, is not carried. The page writes its mathematics as display equations. They are set here as plain lines of text in the same order, with the working kept step by step, because the reader renders no equation blocks; nothing in the algebra is changed, and the numbers can be checked from the two unit conversions it uses. The address it gives for the BATSE fluence tables is kept as printed. Nothing in the translated text has been changed.",
    "ar": "النص الإنجليزي هو الأصل من ويكيبوكس برخصة CC BY-SA 4.0، والعربية ترجمة بنفس الرخصة. وعناوين الصفحة نفسها، التدفق الزمني والمثال المُنير ومنذ زمن بعيد في مجرة بعيدة جدا، تصير أقسام هذا الفصل؛ ومراجعها محذوفة، ورسمها الوحيد، خريطة سماوية لمواضع الانفجارات، غير منقول. وتكتب الصفحة رياضياتها معادلات معروضة. وقد وُضعت هنا أسطر نص عادية بالترتيب نفسه، مع إبقاء الحل خطوة بخطوة، لأن القارئ لا يعرض كتل معادلات؛ ولم يتغير شيء في الجبر، ويمكن التحقق من الأرقام من التحويلين الوحديين المستخدمين. والعنوان الذي تعطيه لجداول التدفق الزمني في باتسي مبقى كما طُبع. ولم يتغير شيء في النص المترجم."
  },
  "sections": [
    {
      "id": "why",
      "num": "15.3.1",
      "title": {
        "en": "Why fluence, and not luminosity",
        "ar": "لماذا التدفق الزمني لا الضيائية"
      },
      "paras": [
        {
          "en": "The distances to sources of gamma-ray bursts (GRBs) and their origins were not known until late 1990s. In particular, it was not clear whether GRBs originated in our solar system, in our galaxy, or in distant galaxies.",
          "ar": "لم تكن المسافات إلى مصادر انفجارات أشعة غاما وأصولها معلومة حتى أواخر التسعينيات. وعلى وجه الخصوص لم يكن واضحا هل تنشأ هذه الانفجارات في مجموعتنا الشمسية أم في مجرتنا أم في مجرات بعيدة."
        },
        {
          "en": "In addition, the light spectrum of GRBs has multiple peaks and a complex structure. This causes changes in the energy received per second. Without knowing our distance from the progenitors, and since through the course of the GRB the energy randomly changes, the energy output must be given in terms of total energy received per unit area of detector surface.",
          "ar": "وعلاوة على ذلك، لطيف انفجارات أشعة غاما قمم متعددة وبنية معقدة. وهذا يسبب تغيرات في الطاقة المستقبلة في الثانية. وبلا معرفة المسافة إلى المصادر، ولأن الطاقة تتغير عشوائيا خلال الانفجار، فلا بد من إعطاء الطاقة المتحررة بوصفها الطاقة الكلية المستقبلة لكل وحدة مساحة من سطح الكاشف."
        },
        {
          "en": "This can be done by integrating the energy flux over the duration of the burst. This quantity is called the fluence (S) with units of J/m^2. Gamma-ray bursts typically have fluences between 10^-12 J m^-2 to 10^-7 J m^-2.",
          "ar": "ويمكن فعل ذلك بتكامل تدفق الطاقة على مدة الانفجار. وتُسمى هذه الكمية التدفق الزمني (S) ووحدتها جول/م^2. والتدفق الزمني لانفجارات أشعة غاما يتراوح عادة بين 10^-12 جول/م^2 و10^-7 جول/م^2."
        },
        {
          "en": "Data for flux and fluences for GRBs can be seen for yourself at http://www.batse.msfc.nasa.gov/batse/grb/catalog/4b/tables/4br_grossc.flux.",
          "ar": "ويمكنك أن ترى بنفسك بيانات التدفق والتدفق الزمني لانفجارات أشعة غاما على http://www.batse.msfc.nasa.gov/batse/grb/catalog/4b/tables/4br_grossc.flux."
        }
      ]
    },
    {
      "id": "law",
      "num": "15.3.2",
      "title": {
        "en": "Fluence and distance",
        "ar": "التدفق الزمني والمسافة"
      },
      "paras": [
        {
          "en": "In order to investigate possible distance to the progenitor of a GRB we need to derive an equation that relates Fluence with distances. Consider a progenitor that has a luminosity of L and is at a distance r from earth, and assume an isotropic burst. After the light has traveled a distance of r, the luminosity will be spread out equally over the surface of a sphere with radius r, with the progenitor at the center of this sphere. The surface area of this sphere will be",
          "ar": "للبحث في المسافة المحتملة إلى مصدر الانفجار نحتاج إلى معادلة تربط التدفق الزمني بالمسافات. تخيل مصدرا ضيائيته L وعلى مسافة r من الأرض، وافترض أن الانفجار متماثل في كل الاتجاهات. وبعد أن يقطع الضوء مسافة r تنتشر الضيائية بالتساوي على سطح كرة نصف قطرها r والمصدر في مركزها. ومساحة سطح هذه الكرة هي"
        },
        {
          "en": "A = 4 π r^2",
          "ar": "A = 4 π r^2"
        },
        {
          "en": "The flux (in W/m^2) that earth receives will be equal to the luminosity divided by the surface area of a sphere with radius r,",
          "ar": "والتدفق (بالواط/م^2) الذي تستقبله الأرض يساوي الضيائية مقسومة على مساحة سطح كرة نصف قطرها r،"
        },
        {
          "en": "F = L / (4 π r^2)",
          "ar": "F = L / (4 π r^2)"
        },
        {
          "en": "This is the well known inverse square law of radiation. The fluences will be the amount of energy received over the time duration of the GRB. This can be found by integrating the flux with respect to time.",
          "ar": "وهذا هو قانون التربيع العكسي المعروف للإشعاع. وأما التدفق الزمني فهو مقدار الطاقة المستقبلة على مدى مدة الانفجار، ويُوجد بتكامل التدفق بالنسبة إلى الزمن."
        },
        {
          "en": "∫ F dt = ∫ (L / (4 π r^2)) dt = (1 / (4 π r^2)) ∫ L dt = E / (4 π r^2)",
          "ar": "∫ F dt = ∫ (L / (4 π r^2)) dt = (1 / (4 π r^2)) ∫ L dt = E / (4 π r^2)"
        },
        {
          "en": "S = E / (4 π r^2)",
          "ar": "S = E / (4 π r^2)"
        },
        {
          "en": "Where E is the energy of the gamma-ray burst and r is the distance the source is from earth. S is fluences and has units of J/m^2.",
          "ar": "حيث E طاقة انفجار أشعة غاما، وr مسافة المصدر عن الأرض. وS هو التدفق الزمني ووحدته جول/م^2."
        }
      ]
    },
    {
      "id": "example",
      "num": "15.3.3",
      "title": {
        "en": "The example that decides it",
        "ar": "المثال الذي يحسم الأمر"
      },
      "paras": [
        {
          "en": "If we assume the GRB to be in a galaxy 1 Gpc way, what amount of energy would be needed to produce a 10^-7 J m^-2 fluences, which is the upper limit of fluences detected in a GRB.",
          "ar": "لو افترضنا أن الانفجار في مجرة تبعد 1 جيجافرسخ، فما مقدار الطاقة اللازمة لإنتاج تدفق زمني 10^-7 جول/م^2، وهو الحد الأعلى للتدفق الزمني المرصود في انفجار أشعة غاما."
        },
        {
          "en": "E = (4 π r^2) · S = 4 π · (1 Gpc)^2 · (10^-7 J m^-2) = 1 × 10^45 J",
          "ar": "E = (4 π r^2) · S = 4 π · (1 جيجافرسخ)^2 · (10^-7 جول/م^2) = 1 × 10^45 جول"
        },
        {
          "en": "This is the average energy of a GRB given earlier in the introduction.",
          "ar": "وهذه هي متوسط طاقة انفجار أشعة غاما المذكورة سابقا في المدخل."
        },
        {
          "en": "Now, in contrast, let's assume that the GRB source is within our galaxy. The extended corona around our Galaxy is about 100 kpc away.",
          "ar": "والآن، وعلى النقيض، لنفترض أن مصدر الانفجار داخل مجرتنا. والإكليل الممتد حول مجرتنا يبعد نحو 100 كيلوفرسخ."
        },
        {
          "en": "E = (4 π r^2) · S = 4 π · (100 kpc)^2 · (10^-7 J m^-2) = 1 × 10^37 J",
          "ar": "E = (4 π r^2) · S = 4 π · (100 كيلوفرسخ)^2 · (10^-7 جول/م^2) = 1 × 10^37 جول"
        },
        {
          "en": "This is the total energy emitted by a GRB if it were much closer, such as in our Galaxy. This is smaller than the energy given off by a type IA supernova which gives off about 10^44 J.",
          "ar": "وهذه هي الطاقة الكلية المتحررة من انفجار أشعة غاما لو كان أقرب بكثير، كما لو كان في مجرتنا. وهي أصغر من الطاقة المتحررة في مستعر أعظم من النوع Ia، وهو يعطي نحو 10^44 جول."
        },
        {
          "en": "This smaller energy seemed more reasonable to astronomers when GRBs were first being studied. However further evidence shows that the larger of these two numbers is more accurate.",
          "ar": "وقد بدت هذه الطاقة الأصغر أكثر معقولية للفلكيين حين كانت انفجارات أشعة غاما تُدرس أول مرة. غير أن أدلة لاحقة تُظهر أن الرقم الأكبر من هذين هو الأدق."
        }
      ]
    },
    {
      "id": "isotropy",
      "num": "15.3.4",
      "title": {
        "en": "The same in every direction",
        "ar": "الشيء نفسه في كل اتجاه"
      },
      "paras": [
        {
          "en": "The Compton Gamma Ray Observatory satellite on average observed one GRB every 25 hours. Measured positions from the dataset are shown in the figure to the right. The figure shows that there was no statistically significant deviation from an isotropic distribution. The figure also shows that the distribution is not homogeneous. This is significant because this means that the sources of the GRBs can't be neutron stars in the Galactic Disk. The origin must lie outside of our galaxy.",
          "ar": "رصد قمر مرصد كومبتون لأشعة غاما في المتوسط انفجارا واحدا كل 25 ساعة. والمواضع المقاسة في مجموعة البيانات معروضة في الرسم إلى اليمين. ويُظهر الرسم أنه لم يكن هناك انحراف ذو دلالة إحصائية عن توزيع متماثل في كل الاتجاهات. ويُظهر الرسم أيضا أن التوزيع ليس متجانسا. وهذا مهم لأنه يعني أن مصادر انفجارات أشعة غاما لا يمكن أن تكون نجومًا نيوترونية في قرص المجرة. فلا بد أن يكون الأصل خارج مجرتنا."
        },
        {
          "en": "From the earlier example it can be seen that the greater distances have a dramatic effect on the energy required to produce GRBs. One big question about GRBs is understanding what could generate such a large amount of energy in such a short time.",
          "ar": "ويُرى من المثال السابق أن المسافات الأكبر تؤثر تأثيرا هائلا في الطاقة اللازمة لإنتاج هذه الانفجارات. وأحد الأسئلة الكبرى عن انفجارات أشعة غاما هو فهم ما يمكن أن يولد كمية طاقة بهذا الحجم في زمن بهذه القصر."
        }
      ]
    },
    {
      "id": "edge",
      "num": "15.3.5",
      "title": {
        "en": "Is there an edge?",
        "ar": "هل ثمة حد؟"
      },
      "paras": [
        {
          "en": "To determine whether there is an edge to the distribution a brightness distribution argument using fluence can be used. Assume that a gamma ray source has an energy E and a distance r from earth, its fluence would be S = E / (4 π r^2).",
          "ar": "لتحديد هل لانتشارها حد، يمكن استخدام حجة توزيع السطوع بالاعتماد على التدفق الزمني. افترض أن مصدر أشعة غاما طاقته E ويبعد r عن الأرض، فتدفقه الزمني S = E / (4 π r^2)."
        },
        {
          "en": "Solving for r provides, r(S) = (E / (4 π S))^(1/2).",
          "ar": "وبالحل من أجل r نحصل على r(S) = (E / (4 π S))^(1/2)."
        },
        {
          "en": "We assume that all burst sources are isotropic and have the same intrinsic energy, E. For each value of S0 the source will be within a sphere of radius r(S0). If there are n burst sources per unit volume, then the number of sources with fluence of S0 is",
          "ar": "نفترض أن كل مصادر الانفجارات متماثلة في الاتجاهات ولها الطاقة الذاتية نفسها E. ولكل قيمة من S0 يقع المصدر داخل كرة نصف قطرها r(S0). فإذا كان في وحدة الحجم n مصدر انفجار، فإن عدد المصادر ذات التدفق الزمني S0 هو"
        },
        {
          "en": "N(S0) = n · (4/3) π (r(S0))^3 = (4/3) π n (E / (4 π S0))^(3/2)",
          "ar": "N(S0) = n · (4/3) π (r(S0))^3 = (4/3) π n (E / (4 π S0))^(3/2)"
        },
        {
          "en": "This shows that if gamma-ray burst are uniformly distributed throughout space, then the number of bursts observed with fluence greater than some value S0 is proportional to S0^(-3/2). The data from the Compton Gamma Ray Observatory satellite show that this proportionality is not upheld when S is small enough to included very distant galaxies. This implies an edge to the distribution. This could be the edge of the observable universe. Thus we are must likely at the center of an spherically symmetric distribution of gamma ray burst sources.",
          "ar": "وهذا يدل على أنه لو كانت انفجارات أشعة غاما موزعة بانتظام في الفضاء، لكان عدد الانفجارات المرصودة بتدفق زمني أكبر من قيمة ما S0 متناسبا مع S0^(-3/2). وبيانات قمر مرصد كومبتون لأشعة غاما تُظهر أن هذا التناسب لا يصمد حين تصغر S بما يكفي لتشمل مجرات بعيدة جدا. وهذا يعني أن للتوزيع حدًّا. وقد يكون ذلك حد الكون المرئي. ومن ثم فنحن على الأرجح في مركز توزيع كروي التماثل لمصادر انفجارات أشعة غاما."
        }
      ]
    }
  ],
  "takeaway": {
    "en": "What to take away: this page is a worked argument, and the argument is worth more than the answer, because it shows how a distance gets decided when nobody can measure one. Two numbers are computed for the same observed fluence, one if the burst is a billion parsecs away and one if it is a hundred kiloparsecs away, and they differ by a factor of a hundred million. The small one fits inside a supernova, the large one does not fit anything then known, so for a while astronomers preferred the small one. What settled it was not a better telescope but a map: the bursts come from every direction with no preference, which rules out anything sitting in our galaxy's disc, because a disc has a plane. Then the count of faint bursts stopped rising as fast as an even spread of identical sources would require, and that shortfall is an edge, the edge of how far light can have come. The habit worth taking from the page is the third piece: fluence exists because luminosity is not measurable without a distance, so the quantity you can actually record is energy per square metre, and everything else is inference from it. The page's own arithmetic also gives a useful sanity scale: a burst at a billion parsecs has to put out about 10^45 joules, which is the number that made people look for something more violent than a supernova.",
    "ar": "الخلاصة: هذه الصفحة حجة محلولة، والحجة أغلى من الجواب، لأنها تُظهر كيف تُحسم مسافة حين لا يستطيع أحد قياسها. فثمة رقمان يُحسبان للتدفق الزمني المرصود نفسه، أحدهما لو كان الانفجار على بعد مليار فرسخ والآخر لو كان على بعد مئة كيلوفرسخ، والفرق بينهما مئة مليون ضعف. والصغير يناسب مستعرا أعظم، والكبير لا يناسب شيئا كان معروفا حينها، ففضّل الفلكيون الصغير زمنا. والذي حسم الأمر لم يكن تلسكوبا أفضل بل خريطة: فالانفجارات تأتي من كل اتجاه دون تفضيل، وهذا يستبعد أي شيء في قرص مجرتنا، لأن للقرص مستويًا. ثم توقف عدد الانفجارات الخافتة عن الارتفاع بالمعدل الذي يقتضيه توزيع منتظم لمصادر متماثلة، وهذا النقص حدٌّ، هو حد ما استطاع الضوء أن يقطعه. والعادة الجديرة بالأخذ من الصفحة هي الجزء الثالث: التدفق الزمني موجود لأن الضيائية لا تُقاس بلا مسافة، فالكمية التي يمكن تسجيلها فعلا هي الطاقة لكل متر مربع، وكل ما عداها استدلال منها. ويعطي حساب الصفحة نفسه مقياسا مفيدا للتحقق: انفجار على بعد مليار فرسخ عليه أن يحرر نحو 10^45 جول، وهو الرقم الذي جعل الناس يبحثون عن شيء أعنف من مستعر أعظم."
  }
};
