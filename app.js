// Enhanced Application Data with Complete System
const appData = {
  problems: {
    digestive: {
      barriga_inchada: {
        name: "Barriga Inchada (Dilatada)",
        description: "A barriga fica como um 'balão' depois de comer",
        causes: ["Comida apodrecendo/fermentando no intestino", "Desequilíbrio bacteriano"],
        comparison: "Como fruta podre numa caixa - cria gases e cheiro mau",
        treatments: [
          "Alimentação viva (frutas frescas, verduras cruas, germinados)",
          "Eliminar McDonald's, iogurtes, processados",
          "Teste da beterraba para verificar velocidade",
          "Mastigar 30-50 vezes cada garfada",
          "Não beber durante refeições",
          "Enzimas naturais: ananás, papaia, gengibre",
          "Chás: hortelã-pimenta, funcho, camomila"
        ]
      },

    }
  },
  
  constitutionTypes: {
    vata: {
      name: "Vata (Seco, Frio, Irregular)",
      characteristics: ["Magro", "Ansioso", "Intestino irregular", "Seco", "Frio", "Movimentado"],
      emphasis: ["Óleos", "Calor", "Regularidade", "Rotinas fixas"],
      avoid: ["Jejuns longos", "Alimentos secos", "Muito stress", "Irregularidade"],
      protocolAdjustments: ["Mais óleo coco", "Menos especiarias quentes", "Rotinas fixas", "Auto-massagem com óleo"],
      recommendedPractices: ["Meditação calma", "Banhos quentes", "Música suave", "Horários regulares"]
    },
    pitta: {
      name: "Pitta (Quente, Intenso, Ácido)",
      characteristics: ["Médio", "Irritável", "Digestão forte", "Quente", "Intenso", "Competitivo"],
      emphasis: ["Frescor", "Doçura natural", "Moderação", "Calma"],
      avoid: ["Especiarias muito quentes", "Jejuns intensos", "Competição excessiva", "Sol forte"],
      protocolAdjustments: ["Mais kefir", "Menos gengibre", "Exercício suave", "Alimentos refrescantes"],
      recommendedPractices: ["Meditação ao luar", "Natação", "Ambientes frescos", "Cores azuis/verdes"]
    },
    kapha: {
      name: "Kapha (Pesado, Lento, Mucoso)",
      characteristics: ["Mais pesado", "Letárgico", "Retenção", "Mucoso", "Lento", "Estável"],
      emphasis: ["Calor", "Movimento", "Redução muco", "Estimulação"],
      avoid: ["Laticínios", "Doces", "Excesso óleos", "Inactividade"],
      protocolAdjustments: ["Mais especiarias", "Jejuns mais longos", "Exercício vigoroso", "Alimentos picantes"],
      recommendedPractices: ["Exercício intenso", "Música energizante", "Cores quentes", "Acordar cedo"]
    }
  },

  emergencyProtocols: {
    acuteConstipation: {
      name: "Prisão de Ventre Aguda",
      urgency: "Média",
      immediate: ["Magnésio 800mg", "Água morna 2 copos", "Massagem abdominal 10min", "Posição cócoras"],
      shortTerm: ["Enema água morna sal", "Óleo coco 2 col sopa", "Movimento caminhada"],
      support: ["Ameixas secas demolhadas", "Kiwi em jejum", "Psyllium husk"],
      seekHelp: ["Sem evacuação 5+ dias", "Dor abdominal severa", "Vómitos", "Febre"]
    },
    severeBloating: {
      name: "Inchaço Severo",
      urgency: "Baixa-Média",
      immediate: ["Chá funcho concentrado", "Posição joelhos peito", "Massagem circular direita"],
      shortTerm: ["Jejum até alívio", "Carvão activado se extremo", "Respiração profunda"],
      support: ["Compressa quente barriga", "Caminhada suave", "Evitar líquidos nas refeições"],
      seekHelp: ["Inchaço não diminui 24h", "Dor intensa", "Impossibilidade gases", "Febre"]
    },
    foodPoisoning: {
      name: "Intoxicação Alimentar",
      urgency: "Média-Alta",
      immediate: ["Carvão activado 2 cápsulas + 2 copos água", "Repetir 2h depois"],
      shortTerm: ["Jejum 24h", "Só líquidos", "Argila água", "Descanso total"],
      support: ["Probióticos 4h após carvão", "Água coco", "Chá camomila"],
      seekHelp: ["Desidratação severa", "Sangue fezes/vómitos", "Febre alta", "Confusão mental"]
    }
  },

  protocols90Days: {
    phase1: {
      name: "Fase 1: Reset Fundamental",
      duration: "Dias 1-21",
      objectives: ["Eliminar toxinas básicas", "Quebrar vícios alimentares", "Iniciar protocolos base"],
      weeks: {
        week1: {
          name: "Eliminação",
          days: "1-7",
          focus: "Eliminar toxinas e vícios",
          eliminate: ["Açúcar", "Processados", "Cafeína", "Álcool"],
          reduce: ["Proteínas animais 1 refeição/dia"],
          increase: ["Água 3L/dia com limão"],
          add: ["Probióticos básicos", "Argila (só água inicial)"]
        },
        week2: {
          name: "Intensificação",
          days: "8-14",
          focus: "Jejum suave + protocolos específicos",
          additions: ["Oil pulling 15min", "Antiparasitário sementes abóbora", "Journaling + afirmações"]
        },
        week3: {
          name: "Estabilização",
          days: "15-21",
          focus: "Reintrodução gradual + avaliação",
          activities: ["Teste beterraba dia 14", "Comparar sintomas", "Preparar Fase 2"]
        }
      }
    },
    phase2: {
      name: "Fase 2: Reconstrução Profunda",
      duration: "Dias 22-63",
      objectives: ["Consolidar ganhos", "Personalizar protocolo", "Integrar dimensão espiritual"]
    },
    phase3: {
      name: "Fase 3: Integração e Maestria",
      duration: "Dias 64-90",
      objectives: ["Autonomia gestão saúde", "Intuição corporal", "Inspirar outros"]
    }
  },

  waterKefir: {
    ingredients: ["1L água filtrada sem cloro", "1/4 chávena açúcar mascavado orgânico", "1/4 chávena grãos kefir água", "1 fatia limão orgânico casca", "1 figo seco ou tâmara"],
    equipment: ["Frasco vidro 1.5L", "Coador plástico nunca metal", "Pano ou filtro café", "Elástico"],
    process: [
      "Dissolver açúcar água morna, arrefecer",
      "Adicionar grãos kefir + limão + figo",
      "Cobrir pano, fermentar 24-48h temperatura ambiente",
      "Coar grãos guardar, refrigerar kefir 3 dias"
    ],
    fermentationSigns: {
      correct: ["Bolhas efervescência", "Sabor ácido refrescante", "Cheiro levemente fermentado", "Cor turva"],
      problems: [
        {sign: "Sem bolhas após 48h", cause: "Grãos fracos ou temperatura baixa", solution: "Aquecer ambiente, verificar grãos"},
        {sign: "Sabor muito ácido", cause: "Fermentação excessiva", solution: "Reduzir tempo fermentação"},
        {sign: "Cheiro desagradável", cause: "Contaminação", solution: "Descartar, esterilizar equipamento"}
      ]
    },
    benefits: ["50+ estirpes bactérias", "Microbiota diversa", "Enzimas vivas", "95% imunidade", "Quelação metais"]
  },

  emergencyKit: [
    "Carvão activado (cápsulas)",
    "Argila verde (pó)",
    "Magnésio (comprimidos)",
    "Probióticos (frigorífico)",
    "Óleo coco virgem",
    "Bicarbonato sódio",
    "Sal marinho",
    "Chás: camomila, funcho, hortelã",
    "Fitas pH urina",
    "Termómetro"
  ]
},
      gases_excessivos: {
        name: "Gases Excessivos",
        description: "Flatulência constante com mau cheiro",
        causes: ["Bactérias más produzem gases tóxicos"],
        comparison: "Balão que enche constantemente de ar sujo",
        treatments: [
          "Reequilibrar microbiota com alimentação viva",
          "Probióticos: kefir de água, kombucha caseira",
          "Prebióticos: alho, cebola, banana verde",
          "Sementes linhaça demolhadas 8h",
          "Chás: funcho, cardamomo, anis estrelado",
          "Jejum intermitente 16h para reset",
          "Evitar leguminosas se causarem gases imediatos"
        ]
      },
      obstipacao: {
        name: "Prisão de Ventre",
        description: "Evacuar apenas 1x/dia quando come 5x/dia",
        causes: ["4 'sacos de comida' ficam presos", "Sistema eliminação lento"],
        comparison: "Cano entupido - água não consegue passar",
        treatments: [
          "Meta: evacuar múltiplas vezes/dia em máximo 18h",
          "Ao acordar: água morna com limão",
          "Psyllium husk: 1 colher sopa em água",
          "Magnésio ou água mar diluída",
          "Massagem abdominal circular sentido horário",
          "Squatty Potty ou banquinho nos pés",
          "Caminhada mínimo 30min/dia",
          "Ameixas secas, figos, kiwi em jejum"
        ]
      },
      fezes_colam: {
        name: "Fezes Que Colam",
        description: "Cocó pastoso que cola na sanita",
        causes: ["Placa mucoide nas paredes intestinais"],
        comparison: "Cola que gruda nas paredes dos 'canos' internos",
        treatments: [
          "Limpeza intestinal para remover placa mucoide",
          "Jejum 24-48h só água/chás para reset",
          "Fibras que varrem: psyllium + bentonite",
          "Probióticos potentes: kefir cabra, chucrute",
          "Enemas de café para remoção direta",
          "Mucilaginosos: chia, linhaça, aloé vera",
          "Evitar: glúten, laticínios, açúcar refinado"
        ]
      }
    },
    systemicos: {
      doencas_autoimunes: {
        name: "Doenças Autoimunes",
        description: "Corpo ataca-se a si próprio",
        causes: ["95% imunidade está no intestino comprometido"],
        comparison: "Soldados confusos atacam própria cidade",
        treatments: [
          "Restaurar 95% imunidade intestinal",
          "Eliminar: glúten, laticínios, açúcar, óleos refinados",
          "Ómega-3: chia, linhaça, peixe selvagem",
          "Cúrcuma com pimenta preta",
          "L-Glutamina para reparar parede intestinal",
          "Caldo de ossos: colagénio e minerais",
          "Meditação 10min/dia, sono 7-9h"
        ]
      },
      problemas_pele: {
        name: "Problemas de Pele",
        description: "Acne, rosácea, eczemas",
        causes: ["Pele elimina toxinas que intestino não consegue"],
        comparison: "Cano principal entope, água suja sai secundários",
        treatments: [
          "Tratar intestino, pele cura automaticamente",
          "Água 2-3L/dia para eliminação",
          "Limão em água morna jejum desintoxica",
          "Sumos verdes: couve, aipo, pepino",
          "Argila verde: máscara semanal",
          "Aloé vera gel puro externo",
          "Evitar produtos químicos, parabenos"
        ]
      },
      fungos_candida: {
        name: "Fungos (Candida)",
        description: "Pontos brancos unhas, cotovelos",
        causes: ["Bactérias más crescem demais no intestino"],
        comparison: "Bolor que cresce em casa húmida e suja",
        treatments: [
          "Vinagre de cidra aplicar puro 2x/dia",
          "Óleo coco antifúngico após vinagre",
          "Eliminar todo açúcar (fungos alimentam-se)",
          "Probióticos específicos anti-candida",
          "Alho cru 1-2 dentes/dia",
          "Óleo cáprico ou coco interno",
          "Banhos pés bicarbonato água morna"
        ]
      }
    }
  },
  recipes: {
    cafe_medicinal: {
      name: "Café Medicinal",
      ingredients: [
        "1 chávena café orgânico torra clara",
        "1 colher sobremesa óleo coco",
        "1/2 colher chá cúrcuma em pó",
        "Pitada pimenta preta",
        "1/4 colher chá canela"
      ],
      instructions: [
        "Preparar café orgânico torra clara/média",
        "Adicionar óleo coco e misturar",
        "Adicionar cúrcuma e pimenta preta",
        "Finalizar com canela",
        "NUNCA tomar em jejum - só após pequeno-almoço"
      ],
      benefits: ["Antioxidante", "Anti-inflamatório", "Não vicia"],
      timing: "Apenas após pequeno-almoço sólido"
    },
    mistura_anti_inflamatoria: {
      name: "Mistura Anti-Inflamatória Dourada",
      ingredients: [
        "2 colheres sopa cúrcuma orgânica",
        "1 colher sopa gengibre em pó",
        "1 colher chá pimenta preta moída",
        "1 colher chá canela ceilão",
        "1/2 colher chá cravo moído"
      ],
      instructions: [
        "Misturar todos ingredientes secos",
        "Guardar frasco hermético",
        "Usar 1 colher chá por dose"
      ],
      consumption_methods: [
        "Em óleo coco morno (1 colher sopa)",
        "Leite dourado - misturar leite coco",
        "Em água morna com limão"
      ],
      benefits: ["Articulações", "Digestão", "Fígado", "Cérebro", "Imunidade"]
    },
    mistura_digestiva_matinal: {
      name: "Mistura Digestiva Matinal",
      ingredients: [
        "2 colheres sopa óleo coco virgem",
        "1 colher chá gengibre fresco ralado",
        "Sumo 1/2 limão",
        "1 pitada sal marinho",
        "1/2 colher chá cúrcuma"
      ],
      instructions: [
        "Aquecer óleo coco ligeiramente",
        "Adicionar gengibre, misturar",
        "Adicionar limão, cúrcuma, sal",
        "Misturar até homogéneo"
      ],
      timing: "Em jejum, 30min antes pequeno-almoço",
      duration: "3 meses",
      benefits: ["Vesícula", "Fígado", "Intestino", "Energia", "Pele"]
    },
    kefir_agua: {
      name: "Kefir de Água",
      ingredients: [
        "1L água filtrada sem cloro",
        "1/4 chávena açúcar mascavado orgânico",
        "1/4 chávena grãos kefir de água",
        "1 fatia limão orgânico com casca",
        "1 figo seco ou tâmara (opcional)"
      ],
      equipment: [
        "Frasco vidro 1.5L",
        "Coador plástico (nunca metal)",
        "Pano ou filtro café",
        "Elástico"
      ],
      instructions: [
        "Dissolver açúcar em água morna",
        "Deixar arrefecer completamente",
        "Adicionar grãos kefir de água",
        "Adicionar limão e figo",
        "Cobrir com pano, fixar elástico",
        "Fermentar 24-48h temperatura ambiente",
        "Coar grãos, guardar próximo lote",
        "Refrigerar kefir, consumir 3 dias"
      ],
      fermentation_signs: [
        "Bolhas: efervescência natural",
        "Sabor: ligeiramente ácido, refrescante",
        "Cheiro: levemente fermentado",
        "Cor: ligeiramente turva"
      ],
      benefits: ["50+ estirpes bactérias", "Microbiota", "Digestão", "Imunidade", "Desintoxicação"]
    },
    mistura_anti_parasitas: {
      name: "Mistura Anti-Parasitas",
      ingredients: [
        "2 colheres sopa óleo coco",
        "3 dentes alho esmagados",
        "1 colher chá oregãos secos",
        "1/2 colher chá cravo moído",
        "1 colher chá sementes abóbora moídas"
      ],
      instructions: [
        "Aquecer óleo coco suavemente",
        "Adicionar alho, infundir 5min",
        "Adicionar restantes ingredientes",
        "Coar e guardar frigorífico"
      ],
      protocol: {
        duration: "21 dias (ciclo vida parasitas)",
        dosage: "1 colher sopa 2x/dia",
        timing: "Em jejum e antes jantar",
        repeat: "Pausar 7 dias, repetir se necessário"
      }
    }
  },
  protocols: {
    reset_21_dias: {
      name: "Reset Completo 21 Dias",
      weeks: {
        semana1: {
          name: "Eliminação",
          days: "1-7",
          activities: [
            "Dia 1-3: Jejum intermitente 16:8",
            "Dia 4-7: Só líquidos (sumos, chás, kefir)",
            "Probióticos e enzimas digestivas",
            "Enemas água/café se experiente"
          ]
        },
        semana2: {
          name: "Reconstrução",
          days: "8-14",
          activities: [
            "Dia 8-10: Frutas, vegetais crus",
            "Dia 11-14: Germinados, frutos secos",
            "Kefir água 2x/dia aumentar gradual",
            "Mistura anti-inflamatória 1x/dia"
          ]
        },
        semana3: {
          name: "Estabilização",
          days: "15-21",
          activities: [
            "Alimentação completa saudável",
            "Teste beterraba verificar melhoria",
            "Protocolos manutenção permanentes",
            "Avaliação sintomas, energia, evacuações"
          ]
        }
      }
    },
    anti_candida: {
      name: "Protocolo Anti-Candida Intensivo",
      phases: {
        fase1: {
          name: "Starve (Matar Fome)",
          duration: "2 semanas",
          diet: {
            eliminate: ["Todo açúcar", "Fruta", "Carboidratos"],
            include: ["Proteínas", "Vegetais", "Gorduras boas"]
          },
          supplements: ["Óleo coco", "Alho", "Oregãos"],
          note: "Pode sentir-se pior inicialmente (die-off)"
        },
        fase2: {
          name: "Kill (Matar)",
          duration: "4 semanas",
          diet: "Manter dieta sem açúcares",
          supplements: ["Antifúngicos naturais intensivos", "Probióticos anti-candida"],
          support: ["Cardo mariano", "Dente-de-leão"]
        },
        fase3: {
          name: "Rebuild (Reconstruir)",
          duration: "6+ semanas",
          diet: {
            reintroduce: ["Frutos secos", "Frutas baixo açúcar"]
          },
          supplements: ["Probióticos diversificados", "Prebióticos"],
          maintenance: "Protocolos permanentes"
        }
      }
    }
  },
  foods: {
    healing: {
      beterraba: {
        name: "Beterraba",
        benefits: ["Teste trânsito intestinal", "Fibra", "Nutrientes"],
        preparation: "Raspada fina crua ou sumo",
        timing: "Sozinha para teste",
        optimization: ["Crua preserva enzimas", "Com limão melhora ferro", "Folhas ricas magnésio"]
      },
      frutas_frescas: {
        name: "Frutas Frescas",
        benefits: ["Enzimas vivas", "Vitaminas ativas", "Limpam intestino"],
        timing: "Sozinhas ou 30min antes refeições",
        selection: "Quanto mais fresca e madura melhor",
        optimization: ["Orgânicas sempre possível", "Combinações correctas", "Ordem digestiva"]
      },
      verduras_cruas: {
        name: "Verduras Cruas",
        benefits: ["Enzimas ativas", "Fibra natural", "Vitaminas frescas"],
        preparation: "Lavar bem, cortar pequeno",
        why_raw: "Cozinhar mata enzimas",
        incorporation: "1 salada pequena/dia, aumentar gradual"
      },
      germinados: {
        name: "Germinados",
        benefits: ["Concentração máxima nutrientes", "Super-comida natural"],
        examples: ["Alfafa", "Feijão-mungo", "Bróculos"],
        home_sprouting: [
          "Demolhar sementes 8-12h",
          "Escorrer, colocar frasco com tela",
          "Enxaguar 2x/dia por 2-5 dias",
          "Colher quando broto 1-2cm"
        ]
      }
    },
    harmful: {
      mcdonalds: {
        name: "McDonald's e Fast Food",
        problems: ["Comida morta", "Químicos", "Inflama", "Alimenta bactérias más"],
        alternatives: "Comida caseira feita na hora",
        detox: ["Jejum 24h reset papilas", "Substituir gradual", "Probióticos reduzir cravings"]
      },
      iogurtes: {
        name: "Iogurtes Comerciais",
        problems: ["Pasteurizados", "Matam bactérias boas", "Alimentam fungos"],
        experience: "Oradora: 4/dia → intestino irritável + problemas ovários",
        alternatives: "Kefir coco caseiro",
        transition: "Iogurte grego → kefir → kefir água"
      },
      pasteurizados: {
        name: "Alimentos Pasteurizados",
        process: "Aquecimento 300°C mata micróbios",
        problems: ["Mata bons e maus", "Destrói enzimas", "Remove vitaminas"],
        recovery: ["Enzimas vivas", "Probióticos", "Suplementar vitaminas B"]
      }
    }
  },
  beetTest: {
    name: "Teste da Beterraba",
    purpose: "Medir velocidade trânsito intestinal",
    procedure: [
      "Comprar beterraba crua",
      "Raspar fina ou fazer sumo",
      "Comer numa refeição",
      "Anotar hora consumo",
      "Observar quando xixi/cocó ficam rosa",
      "Contar horas entre consumo e cor"
    ],
    results: {
      normal: {
        time: "Até 18 horas",
        meaning: "Intestino velocidade correcta",
        action: "Manter hábitos saudáveis"
      },
      slow: {
        time: "24-96 horas ou mais",
        meaning: "Comida apodrece dias dentro",
        treatments: ["Psyllium husk 2x/dia", "Probióticos", "Magnésio", "Exercício", "Massagem abdominal"]
      },
      fast: {
        time: "Menos 12 horas",
        meaning: "Não absorve nutrientes",
        treatments: ["Fibras insolúveis", "Enzimas digestivas", "6 refeições pequenas", "Mastigar mais", "Glutamina"]
      }
    }
  },

  clayTherapy: {
    types: {
      green_clay: {
        name: "Argila Verde (Montmorilonita)",
        composition: {
          silica: "45-60% - cicatrização regeneração",
          aluminum: "15-25% - adstringente purificante",
          iron: "3-8% - oxigenação celular",
          magnesium: "2-5% - relaxamento muscular",
          potassium: "1-3% - equilíbrio electrolítico"
        },
        properties: ["Absorção toxinas", "Adsorção electromagnética", "Remineralização", "Anti-inflamatória", "Bactericida"],
        bestFor: ["Desintoxicação", "Inflamações", "Infecções", "Metais pesados"]
      },
      white_clay: {
        name: "Argila Branca (Caulino)",
        properties: ["Mais suave", "Menos absorvente", "Cicatrizante", "Digestiva"],
        bestFor: ["Pele sensível", "Uso prolongado", "Feridas úlceras", "Uso interno suave"]
      }
    },
    internalUse: {
      preparation: "1 colher chá argila + 200ml água filtrada + misturar madeira/plástico + repousar 8-12h",
      progression: {
        week1: "Só água de argila (parte líquida)",
        week2: "Incluir sedimento",
        week3_4: "Dose completa",
        pause: "1 semana cada mês"
      },
      timing: "Jejum 1h antes pequeno-almoço, 2h longe medicamentos, 2L água extra",
      conditions: {
        gases: "Absorve gases, neutraliza ácidos, equilibra pH, reduz fermentação",
        diarrhea: "Absorve toxinas bacterianas, protege mucosa, repovoamento mineral",
        heavyMetals: "Quelação natural Hg/Pb/Al, eliminação segura fezes, 3-6 meses"
      }
    },
    externalUse: {
      poultices: {
        preparation: "2-3 colheres sopa argila + água → pasta cremosa + aplicar 1-2cm",
        applications: {
          abdominal: "Sobre barriga inchada, 30-60min, 2-3x/dia",
          skin: "Acne 15-20min, eczema 30min suave, psoríase fina até quase seco"
        }
      },
      baths: {
        detox: "1-2 chávenas argila verde + banheira água morna + 20-30min + esfregar pele + duche frio",
        frequency: "1-2x semana protocolos intensivos"
      }
    }
  },

  naturalHygiene: {
    toothpaste: {
      mineralizing: {
        name: "Base Mineralizante",
        ingredients: ["2 col sopa argila branca", "1 col sopa bicarbonato", "1 col chá sal marinho", "10 gotas óleo hortelã", "Água suficiente"],
        preparation: "Misturar secos, adicionar água gradual até cremoso, guardar vidro, usar colher"
      },
      antiseptic: {
        name: "Versão Antisséptica",
        ingredients: ["2 col sopa argila branca", "1 col sopa bicarbonato", "1 col chá sal marinho", "1 col chá óleo coco", "5 gotas tea tree", "1 pitada cúrcuma"],
        use: "Para problemas gengivais"
      },
      whitening: {
        name: "Branqueamento Natural",
        ingredients: ["3 col sopa carvão activado", "1 col sopa óleo coco derretido", "10 gotas óleo limão"],
        frequency: "2-3x semana máximo"
      }
    },
    oilPulling: {
      protocol: "1 col sopa óleo coco/gergelim/girassol + 15-20min balançar suave + cuspir lixo + enxaguar água morna sal",
      benefits: ["Redução placa 50% em 2 semanas", "Melhoria gengivite 80%", "Eliminação hálito", "Fortalecimento esmalte"],
      oils: {
        coconut: "Antifúngico natural, sabor suave",
        sesame: "Tradicional ayurveda, rico minerais",
        sunflower: "Económico, boa absorção"
      }
    },
    deodorants: {
      powder: {
        ingredients: ["1/4 chávena bicarbonato", "1/4 chávena amido milho", "20 gotas lavanda", "10 gotas tea tree"],
        application: "Borla ou pincel"
      },
      cream: {
        ingredients: ["1/3 chávena óleo coco", "1/4 chávena bicarbonato", "1/4 chávena amido", "15 gotas óleos escolha"],
        preparation: "Derreter óleo, misturar, solidificar"
      },
      sensitiveSkin: {
        adjustments: ["Reduzir bicarbonato metade", "Aumentar amido", "Adicionar argila branca", "Óleos suaves"]
      }
    },
    essentialOils: ["Lavanda", "Tea Tree", "Hortelã", "Eucalipto", "Limão", "Gerânio", "Palmarosa"]
  },

  phBalance: {
    acidosisPromotes: [
      "Inflamação crónica - citocinas inflamatórias",
      "Crescimento patógenos - bactérias/fungos prosperam",
      "Desmineralização - usa minerais ossos",
      "Má oxigenação - células recebem menos O2",
      "Cancro - células cancerígenas prosperam acidez"
    ],
    alkalinePromotes: [
      "Sistema imune forte - glóbulos brancos optimais",
      "Oxigenação celular - melhor transporte O2",
      "Microbiota benéfica - bactérias boas prosperam",
      "Minerais preservados - ossos/dentes fortes",
      "Energia celular - mitocôndrias eficientes"
    ],
    foods: {
      acidifying: {
        high: ["Carne vermelha", "Queijos duros", "Açúcar branco", "Refrigerantes", "Álcool"],
        medium: ["Peixe", "Ovos", "Cereais refinados", "Café", "Chocolate"],
        low: ["Frutos secos", "Leguminosas", "Cereais integrais"]
      },
      alkalizing: {
        high: ["Limão", "Folhas verdes", "Pepino", "Aipo", "Algas"],
        medium: ["Abacate", "Beterraba", "Cenoura", "Brócolis"],
        low: ["Maçã", "Banana", "Uvas", "Batata doce"]
      }
    },
    homeTesting: {
      materials: ["Fitas pH farmácia", "Primeira urina manhã", "Registo 3-7 dias"],
      interpretation: {
        ideal: "6.5-7.0 primeira urina",
        acceptable: "6.0-6.5 ocasional",
        acidosis: "<6.0 necessita alcalinização",
        tooAlkaline: ">7.5 raro, possível infecção"
      }
    }
  },

  spiritualPractices: {
    emotionalDigestion: {
      concept: "Para boa digestão física preciso boa digestão emocional",
      undigestedSituations: [
        "Traumas não resolvidos permanecem 'presos' corpo",
        "Relacionamentos tóxicos drenam energia digestiva",
        "Trabalho insatisfatório stress crónico afecta estômago",
        "Perdas não elaboradas bloqueiam fluxo energético",
        "Raiva reprimida afecta vesícula (medicina chinesa)",
        "Medo crónico afecta rins intestino grosso"
      ],
      assessmentQuestions: [
        {
          question: "Tenho situações não resolvidas que me incomodam?",
          type: "scale",
          min: 1,
          max: 10
        },
        {
          question: "Sinto-me em paz com o meu passado?",
          type: "scale",
          min: 1,
          max: 10
        },
        {
          question: "Os meus relacionamentos nutrem-me?",
          type: "scale",
          min: 1,
          max: 10
        },
        {
          question: "Sinto-me realizado no trabalho/vida?",
          type: "scale",
          min: 1,
          max: 10
        }
      ]
    },
    manifestation: {
      lowVibration: {
        language: ["Tenho sempre...", "Nunca consigo...", "É genético..."],
        emotions: ["Medo", "Raiva", "Desespero", "Vitimização"],
        result: "Perpetua e agrava problemas"
      },
      highVibration: {
        language: ["Estou a curar-me", "Cada dia melhoro", "Corpo sabe curar-se"],
        emotions: ["Gratidão", "Esperança", "Amor próprio", "Confiança"],
        result: "Acelera processo cura"
      }
    },
    dailyPractices: {
      morningVisualization: {
        name: "Visualização Matinal",
        duration: "10-15 minutos ao acordar",
        steps: [
          "Respirar profundo 3x centrar",
          "Visualizar intestino saudável cor rosa vibrante",
          "Imaginar digestão perfeita evacuações normais",
          "Sentir energia vital fluindo livremente",
          "Agradecer cura que está acontecendo"
        ]
      },
      sacredMeal: {
        name: "Protocolo Refeição Sagrada",
        before: [
          "1 minuto silêncio",
          "Gratidão comida/natureza/quem preparou",
          "Intenção: 'Que alimento me cure nutra'",
          "3 respirações profundas"
        ],
        during: [
          "Mastigar mínimo 30x garfada",
          "Saborear todos sabores texturas",
          "Presença: sem TV/telemóvel/livros",
          "Silêncio ou conversa leve positiva"
        ],
        after: [
          "Gratidão nutrição recebida",
          "Mão estômago enviar amor",
          "10min descanso antes actividade"
        ]
      }
    },
    affirmations: {
      categories: {
        digestive: [
          "Meu intestino está curado e saudável",
          "Digiro perfeitamente todos alimentos",
          "Evacuo fácil e completamente"
        ],
        general: [
          "Meu corpo sabe como curar-se",
          "Estou em paz comigo mesmo",
          "Cada dia sinto-me melhor e mais forte"
        ],
        energy: [
          "Tenho energia vital abundante",
          "Acordo revigorado e cheio de vida",
          "Minha energia flui livremente"
        ]
      },
      rules: [
        "Tempo presente: 'Estou' não 'Vou estar'",
        "Positivas: 'Sou saudável' não 'Não doente'",
        "Específicas: detalhes saúde desejada",
        "Emocionais: sentir palavras não só repetir"
      ]
    }
  }
};

// Enhanced Application State
let appState = {
  currentSection: 'dashboard',
  selectedSymptoms: [],
  currentRecipe: null,
  beetTestHistory: [],
  dailyLogs: [],
  currentProtocol: null,
  startDate: null,
  userProgress: {
    daysActive: 0,
    completedTasks: 0,
    currentProtocol: 'Nenhum'
  },
  // New state properties
  clayTherapy: {
    currentDosage: null,
    treatmentHistory: []
  },
  naturalHygiene: {
    oilPullingHistory: [],
    currentRecipes: {}
  },
  phBalance: {
    testHistory: [],
    currentLevel: null
  },
  spiritual: {
    constitutionType: null,
    dailyPractices: [],
    affirmationLibrary: [],
    manifestationLog: []
  },
  emergency: {
    kitStatus: {},
    protocolsUsed: []
  },
  protocol90Days: {
    currentPhase: null,
    currentWeek: null,
    startDate: null,
    completedTasks: []
  },
  waterKefir: {
    batches: [],
    qualityTests: []
  },
  timers: {
    oilPulling: null,
    kefirFermentation: null,
    practiceSession: null
  }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupNavigation();
  setupDashboard();
  setupSymptomChecker();
  setupTreatments();
  setupRecipes();
  setupBeetTest();
  setupFoods();
  setupProtocols();
  setupProgress();
  setupModal();
  
  // New enhanced sections
  setupClayTherapy();
  setupNaturalHygiene();
  setupPhBalance();
  setupSpiritual();
  setupEmergency();
  setupWaterKefir();
  
  // Load saved data (simulate from previous sessions)
  loadAppState();
  
  // Show dashboard by default
  showSection('dashboard');
}

// Navigation System
function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.getAttribute('data-section');
      showSection(section);
      
      // Update active nav link
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      // Close mobile menu
      navMenu.classList.remove('active');
    });
  });
  
  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }
  
  // Dashboard card navigation
  const dashboardCards = document.querySelectorAll('.dashboard-card');
  dashboardCards.forEach(card => {
    card.addEventListener('click', () => {
      const section = card.getAttribute('data-section');
      if (section) {
        showSection(section);
        
        // Update nav
        navLinks.forEach(l => l.classList.remove('active'));
        const targetNav = document.querySelector(`[data-section="${section}"]`);
        if (targetNav) targetNav.classList.add('active');
      }
    });
  });
}

function showSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => section.classList.remove('active'));
  
  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
    appState.currentSection = sectionId;
  }
}

// Dashboard Setup
function setupDashboard() {
  updateDashboardStats();
}

function updateDashboardStats() {
  document.getElementById('daysActive').textContent = appState.userProgress.daysActive;
  document.getElementById('completedTasks').textContent = appState.userProgress.completedTasks;
  document.getElementById('currentProtocol').textContent = appState.userProgress.currentProtocol;
}

// Symptom Checker
function setupSymptomChecker() {
  renderSymptoms();
  
  const getRecommendationsBtn = document.getElementById('getRecommendations');
  if (getRecommendationsBtn) {
    getRecommendationsBtn.addEventListener('click', generateRecommendations);
  }
}

function renderSymptoms() {
  const digestiveContainer = document.getElementById('digestiveSymptoms');
  const systemicContainer = document.getElementById('systemicSymptoms');
  
  if (digestiveContainer) {
    digestiveContainer.innerHTML = '';
    Object.entries(appData.problems.digestive).forEach(([key, problem]) => {
      const symptomCard = createSymptomCard(key, problem, 'digestive');
      digestiveContainer.appendChild(symptomCard);
    });
  }
  
  if (systemicContainer) {
    systemicContainer.innerHTML = '';
    Object.entries(appData.problems.systemicos).forEach(([key, problem]) => {
      const symptomCard = createSymptomCard(key, problem, 'systemic');
      systemicContainer.appendChild(symptomCard);
    });
  }
}

function createSymptomCard(key, problem, category) {
  const card = document.createElement('div');
  card.className = 'symptom-card';
  card.setAttribute('data-symptom', key);
  card.setAttribute('data-category', category);
  
  card.innerHTML = `
    <h4>${problem.name}</h4>
    <p>${problem.description}</p>
  `;
  
  card.addEventListener('click', () => toggleSymptomSelection(card, key, problem));
  
  return card;
}

function toggleSymptomSelection(card, key, problem) {
  const isSelected = card.classList.contains('selected');
  
  if (isSelected) {
    card.classList.remove('selected');
    appState.selectedSymptoms = appState.selectedSymptoms.filter(s => s.key !== key);
  } else {
    card.classList.add('selected');
    appState.selectedSymptoms.push({ key, problem });
  }
  
  updateSelectedSymptomsDisplay();
}

function updateSelectedSymptomsDisplay() {
  const container = document.getElementById('selectedSymptoms');
  const tagsContainer = document.getElementById('symptomTags');
  
  if (appState.selectedSymptoms.length > 0) {
    container.style.display = 'block';
    
    tagsContainer.innerHTML = '';
    appState.selectedSymptoms.forEach(symptom => {
      const tag = document.createElement('span');
      tag.className = 'symptom-tag';
      tag.innerHTML = `
        ${symptom.problem.name}
        <span class="remove-tag" onclick="removeSymptom('${symptom.key}')">&times;</span>
      `;
      tagsContainer.appendChild(tag);
    });
  } else {
    container.style.display = 'none';
  }
}

function removeSymptom(key) {
  appState.selectedSymptoms = appState.selectedSymptoms.filter(s => s.key !== key);
  
  // Update UI
  const card = document.querySelector(`[data-symptom="${key}"]`);
  if (card) card.classList.remove('selected');
  
  updateSelectedSymptomsDisplay();
}

function generateRecommendations() {
  const container = document.getElementById('recommendations');
  
  if (appState.selectedSymptoms.length === 0) {
    alert('Por favor, selecione pelo menos um sintoma.');
    return;
  }
  
  container.style.display = 'block';
  container.innerHTML = '<h3>Recomendações Personalizadas</h3>';
  
  appState.selectedSymptoms.forEach(symptom => {
    const recommendationCard = document.createElement('div');
    recommendationCard.className = 'recommendation-card';
    
    recommendationCard.innerHTML = `
      <h4>${symptom.problem.name}</h4>
      <p><strong>Comparação:</strong> ${symptom.problem.comparison}</p>
      <p><strong>Tratamentos recomendados:</strong></p>
      <ul class="treatment-list">
        ${symptom.problem.treatments.map(treatment => `<li>${treatment}</li>`).join('')}
      </ul>
    `;
    
    container.appendChild(recommendationCard);
  });
}

// Treatments Database
function setupTreatments() {
  renderTreatments();
  setupTreatmentSearch();
  setupTreatmentFilters();
}

function renderTreatments() {
  const container = document.getElementById('treatmentsGrid');
  if (!container) return;
  
  container.innerHTML = '';
  
  // Combine all problems
  const allProblems = {
    ...appData.problems.digestive,
    ...appData.problems.systemicos
  };
  
  Object.entries(allProblems).forEach(([key, problem]) => {
    const treatmentCard = createTreatmentCard(key, problem);
    container.appendChild(treatmentCard);
  });
}

function createTreatmentCard(key, problem) {
  const card = document.createElement('div');
  card.className = 'card treatment-card';
  card.setAttribute('data-category', Object.keys(appData.problems.digestive).includes(key) ? 'digestive' : 'systemic');
  
  card.innerHTML = `
    <div class="card__body">
      <h4>${problem.name}</h4>
      <p class="description">${problem.description}</p>
      <div class="comparison">
        <strong>Comparação:</strong> ${problem.comparison}
      </div>
      <ul class="treatment-list">
        ${problem.treatments.slice(0, 3).map(treatment => `<li>${treatment}</li>`).join('')}
        ${problem.treatments.length > 3 ? `<li><em>+${problem.treatments.length - 3} mais tratamentos...</em></li>` : ''}
      </ul>
      <button class="btn btn--secondary btn--sm" onclick="showTreatmentDetails('${key}')">
        Ver Todos os Tratamentos
      </button>
    </div>
  `;
  
  return card;
}

function setupTreatmentSearch() {
  const searchInput = document.getElementById('treatmentSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();
      filterTreatments(searchTerm);
    });
  }
}

function setupTreatmentFilters() {
  const filterTags = document.querySelectorAll('.filter-tag');
  filterTags.forEach(tag => {
    tag.addEventListener('click', (e) => {
      // Update active filter
      filterTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      
      const filter = tag.getAttribute('data-filter');
      filterTreatmentsByCategory(filter);
    });
  });
}

function filterTreatments(searchTerm) {
  const cards = document.querySelectorAll('.treatment-card');
  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    if (text.includes(searchTerm)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

function filterTreatmentsByCategory(category) {
  const cards = document.querySelectorAll('.treatment-card');
  cards.forEach(card => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

function showTreatmentDetails(problemKey) {
  const allProblems = {
    ...appData.problems.digestive,
    ...appData.problems.systemicos
  };
  
  const problem = allProblems[problemKey];
  if (!problem) return;
  
  const modalContent = `
    <h3>${problem.name}</h3>
    <p><strong>Descrição:</strong> ${problem.description}</p>
    <p><strong>Causas:</strong></p>
    <ul>
      ${problem.causes.map(cause => `<li>${cause}</li>`).join('')}
    </ul>
    <p><strong>Comparação:</strong> ${problem.comparison}</p>
    <p><strong>Todos os Tratamentos:</strong></p>
    <ul>
      ${problem.treatments.map(treatment => `<li>${treatment}</li>`).join('')}
    </ul>
  `;
  
  showModal(modalContent);
}

// Recipe Calculator
function setupRecipes() {
  populateRecipeSelector();
  setupRecipeCalculator();
}

function populateRecipeSelector() {
  const select = document.getElementById('recipeSelect');
  if (!select) return;
  
  Object.entries(appData.recipes).forEach(([key, recipe]) => {
    const option = document.createElement('option');
    option.value = key;
    option.textContent = recipe.name;
    select.appendChild(option);
  });
  
  select.addEventListener('change', (e) => {
    const recipeKey = e.target.value;
    if (recipeKey) {
      showRecipeCalculator(recipeKey);
    } else {
      hideRecipeCalculator();
    }
  });
}

function setupRecipeCalculator() {
  const decreaseBtn = document.getElementById('decreaseQty');
  const increaseBtn = document.getElementById('increaseQty');
  const quantityInput = document.getElementById('quantityMultiplier');
  const printBtn = document.getElementById('printShoppingList');
  
  if (decreaseBtn) {
    decreaseBtn.addEventListener('click', () => {
      const current = parseFloat(quantityInput.value);
      if (current > 0.5) {
        quantityInput.value = current - 0.5;
        updateRecipeQuantities();
      }
    });
  }
  
  if (increaseBtn) {
    increaseBtn.addEventListener('click', () => {
      const current = parseFloat(quantityInput.value);
      if (current < 10) {
        quantityInput.value = current + 0.5;
        updateRecipeQuantities();
      }
    });
  }
  
  if (quantityInput) {
    quantityInput.addEventListener('input', updateRecipeQuantities);
  }
  
  if (printBtn) {
    printBtn.addEventListener('click', printShoppingList);
  }
}

function showRecipeCalculator(recipeKey) {
  const recipe = appData.recipes[recipeKey];
  if (!recipe) return;
  
  appState.currentRecipe = { key: recipeKey, recipe };
  
  const calculator = document.getElementById('recipeCalculator');
  const recipeInfo = document.getElementById('recipeInfo');
  
  if (calculator) calculator.style.display = 'block';
  
  if (recipeInfo) {
    recipeInfo.innerHTML = `
      <h3>${recipe.name}</h3>
      ${recipe.benefits ? `<p><strong>Benefícios:</strong> ${recipe.benefits.join(', ')}</p>` : ''}
      ${recipe.timing ? `<p><strong>Timing:</strong> ${recipe.timing}</p>` : ''}
      ${recipe.duration ? `<p><strong>Duração:</strong> ${recipe.duration}</p>` : ''}
    `;
  }
  
  updateRecipeQuantities();
}

function hideRecipeCalculator() {
  const calculator = document.getElementById('recipeCalculator');
  if (calculator) calculator.style.display = 'none';
  appState.currentRecipe = null;
}

function updateRecipeQuantities() {
  if (!appState.currentRecipe) return;
  
  const multiplier = parseFloat(document.getElementById('quantityMultiplier').value) || 1;
  const recipe = appState.currentRecipe.recipe;
  
  // Update ingredients list
  const ingredientsList = document.getElementById('ingredientsList');
  if (ingredientsList) {
    ingredientsList.innerHTML = recipe.ingredients.map(ingredient => 
      `<div class="ingredient-item">${multiplyIngredient(ingredient, multiplier)}</div>`
    ).join('');
  }
  
  // Update shopping list
  const shoppingList = document.getElementById('shoppingList');
  if (shoppingList) {
    shoppingList.innerHTML = recipe.ingredients.map(ingredient => 
      `<div class="shopping-item">${multiplyIngredient(ingredient, multiplier)}</div>`
    ).join('');
  }
}

function multiplyIngredient(ingredient, multiplier) {
  // Simple multiplication logic for common measurements
  return ingredient.replace(/(\d+(?:\.\d+)?)/g, (match) => {
    const num = parseFloat(match) * multiplier;
    return num % 1 === 0 ? num.toString() : num.toFixed(1);
  });
}

function printShoppingList() {
  if (!appState.currentRecipe) return;
  
  const multiplier = parseFloat(document.getElementById('quantityMultiplier').value) || 1;
  const recipe = appState.currentRecipe.recipe;
  
  const printContent = `
    <h2>Lista de Compras - ${recipe.name}</h2>
    <p><strong>Quantidade:</strong> ${multiplier}x</p>
    <ul>
      ${recipe.ingredients.map(ingredient => 
        `<li>${multiplyIngredient(ingredient, multiplier)}</li>`
      ).join('')}
    </ul>
  `;
  
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html>
      <head><title>Lista de Compras</title></head>
      <body>${printContent}</body>
    </html>
  `);
  printWindow.print();
}

// Beet Test Tracker
function setupBeetTest() {
  const calculateBtn = document.getElementById('calculateTransit');
  if (calculateBtn) {
    calculateBtn.addEventListener('click', calculateTransitTime);
  }
  
  displayBeetTestHistory();
}

function calculateTransitTime() {
  const consumptionTime = document.getElementById('consumptionTime').value;
  const colorationTime = document.getElementById('colorationTime').value;
  
  if (!consumptionTime || !colorationTime) {
    alert('Por favor, preencha ambas as datas e horas.');
    return;
  }
  
  const consumption = new Date(consumptionTime);
  const coloration = new Date(colorationTime);
  
  if (coloration <= consumption) {
    alert('A hora da coloração deve ser posterior à hora do consumo.');
    return;
  }
  
  const transitHours = (coloration - consumption) / (1000 * 60 * 60);
  
  // Save test result
  const testResult = {
    date: new Date().toISOString(),
    consumptionTime: consumptionTime,
    colorationTime: colorationTime,
    transitHours: transitHours
  };
  
  appState.beetTestHistory.push(testResult);
  
  // Show result
  displayTestResult(transitHours);
  
  // Update history
  displayBeetTestHistory();
  
  // Clear form
  document.getElementById('consumptionTime').value = '';
  document.getElementById('colorationTime').value = '';
}

function displayTestResult(hours) {
  const resultContainer = document.getElementById('testResult');
  if (!resultContainer) return;
  
  let resultClass, interpretation, recommendations;
  
  if (hours <= 18) {
    resultClass = 'normal';
    interpretation = appData.beetTest.results.normal;
  } else if (hours <= 12) {
    resultClass = 'fast';
    interpretation = appData.beetTest.results.fast;
  } else {
    resultClass = 'slow';
    interpretation = appData.beetTest.results.slow;
  }
  
  resultContainer.className = `test-result ${resultClass}`;
  resultContainer.style.display = 'block';
  
  resultContainer.innerHTML = `
    <h3>Resultado do Teste</h3>
    <p><strong>Tempo de Trânsito:</strong> ${hours.toFixed(1)} horas</p>
    <p><strong>Interpretação:</strong> ${interpretation.meaning}</p>
    <p><strong>Ação:</strong> ${interpretation.action || 'Ver tratamentos recomendados'}</p>
    ${interpretation.treatments ? `
      <p><strong>Tratamentos recomendados:</strong></p>
      <ul>
        ${interpretation.treatments.map(treatment => `<li>${treatment}</li>`).join('')}
      </ul>
    ` : ''}
  `;
}

function displayBeetTestHistory() {
  const historyList = document.getElementById('historyList');
  if (!historyList) return;
  
  if (appState.beetTestHistory.length === 0) {
    historyList.innerHTML = '<p>Nenhum teste registado ainda.</p>';
    return;
  }
  
  const historyHTML = appState.beetTestHistory
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(test => {
      const testDate = new Date(test.date).toLocaleDateString('pt-PT');
      return `
        <div class="history-item">
          <strong>${testDate}</strong> - ${test.transitHours.toFixed(1)} horas
        </div>
      `;
    }).join('');
  
  historyList.innerHTML = historyHTML;
}

// Foods Database
function setupFoods() {
  setupFoodTabs();
  renderFoods();
  setupFoodSearch();
}

function setupFoodTabs() {
  const foodTabs = document.querySelectorAll('.food-tabs .tab-btn');
  foodTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabType = tab.getAttribute('data-tab');
      
      // Update active tab
      foodTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show/hide content
      document.getElementById('healingFoods').style.display = tabType === 'healing' ? 'block' : 'none';
      document.getElementById('harmfulFoods').style.display = tabType === 'harmful' ? 'block' : 'none';
    });
  });
}

function renderFoods() {
  renderHealingFoods();
  renderHarmfulFoods();
}

function renderHealingFoods() {
  const container = document.getElementById('healingFoodsGrid');
  if (!container) return;
  
  container.innerHTML = '';
  
  Object.entries(appData.foods.healing).forEach(([key, food]) => {
    const foodCard = createFoodCard(food, 'healing');
    container.appendChild(foodCard);
  });
}

function renderHarmfulFoods() {
  const container = document.getElementById('harmfulFoodsGrid');
  if (!container) return;
  
  container.innerHTML = '';
  
  Object.entries(appData.foods.harmful).forEach(([key, food]) => {
    const foodCard = createFoodCard(food, 'harmful');
    container.appendChild(foodCard);
  });
}

function createFoodCard(food, type) {
  const card = document.createElement('div');
  card.className = `card food-card ${type}`;
  
  let contentHTML = `
    <div class="card__body">
      <h4>${food.name}</h4>
  `;
  
  if (type === 'healing') {
    contentHTML += `
      ${food.benefits ? `
        <p><strong>Benefícios:</strong></p>
        <ul class="benefits-list">
          ${food.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
        </ul>
      ` : ''}
      ${food.timing ? `<p><strong>Timing:</strong> ${food.timing}</p>` : ''}
      ${food.preparation ? `<p><strong>Preparação:</strong> ${food.preparation}</p>` : ''}
    `;
  } else {
    contentHTML += `
      ${food.problems ? `
        <p><strong>Problemas:</strong></p>
        <ul class="problems-list">
          ${food.problems.map(problem => `<li>${problem}</li>`).join('')}
        </ul>
      ` : ''}
      ${food.alternatives ? `<p><strong>Alternativas:</strong> ${food.alternatives}</p>` : ''}
    `;
  }
  
  contentHTML += `
    </div>
  `;
  
  card.innerHTML = contentHTML;
  return card;
}

function setupFoodSearch() {
  const searchInput = document.getElementById('foodSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();
      filterFoods(searchTerm);
    });
  }
}

function filterFoods(searchTerm) {
  const foodCards = document.querySelectorAll('.food-card');
  foodCards.forEach(card => {
    const text = card.textContent.toLowerCase();
    if (text.includes(searchTerm)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Protocols Management
function setupProtocols() {
  setupProtocolTabs();
  renderProtocols();
  setupProtocolActions();
}

function setupProtocolTabs() {
  const protocolTabs = document.querySelectorAll('.protocol-tabs .tab-btn');
  protocolTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabType = tab.getAttribute('data-tab');
      
      // Update active tab
      protocolTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show/hide content
      document.getElementById('reset21').style.display = tabType === 'reset21' ? 'block' : 'none';
      document.getElementById('anticandida').style.display = tabType === 'anticandida' ? 'block' : 'none';
    });
  });
}

function renderProtocols() {
  renderReset21Protocol();
  renderAntiCandidaProtocol();
}

function renderReset21Protocol() {
  const container = document.getElementById('protocolWeeks');
  if (!container) return;
  
  const protocol = appData.protocols.reset_21_dias;
  
  container.innerHTML = '';
  
  Object.entries(protocol.weeks).forEach(([weekKey, week]) => {
    const weekCard = document.createElement('div');
    weekCard.className = 'week-card';
    
    weekCard.innerHTML = `
      <div class="week-header">
        <h4>${week.name} (${week.days})</h4>
      </div>
      <div class="week-content">
        <ul class="activity-list">
          ${week.activities.map(activity => `<li>${activity}</li>`).join('')}
        </ul>
      </div>
    `;
    
    container.appendChild(weekCard);
  });
}

function renderAntiCandidaProtocol() {
  const container = document.getElementById('protocolPhases');
  if (!container) return;
  
  const protocol = appData.protocols.anti_candida;
  
  container.innerHTML = '';
  
  Object.entries(protocol.phases).forEach(([phaseKey, phase]) => {
    const phaseCard = document.createElement('div');
    phaseCard.className = 'phase-card';
    
    let phaseContent = `
      <div class="phase-header">
        <h4>${phase.name} - ${phase.duration}</h4>
      </div>
      <div class="phase-content">
    `;
    
    if (phase.diet) {
      if (typeof phase.diet === 'string') {
        phaseContent += `<p><strong>Dieta:</strong> ${phase.diet}</p>`;
      } else {
        if (phase.diet.eliminate) {
          phaseContent += `
            <p><strong>Eliminar:</strong> ${phase.diet.eliminate.join(', ')}</p>
          `;
        }
        if (phase.diet.include) {
          phaseContent += `
            <p><strong>Incluir:</strong> ${phase.diet.include.join(', ')}</p>
          `;
        }
        if (phase.diet.reintroduce) {
          phaseContent += `
            <p><strong>Reintroduzir:</strong> ${phase.diet.reintroduce.join(', ')}</p>
          `;
        }
      }
    }
    
    if (phase.supplements) {
      phaseContent += `
        <p><strong>Suplementos:</strong> ${phase.supplements.join(', ')}</p>
      `;
    }
    
    if (phase.support) {
      phaseContent += `
        <p><strong>Apoio:</strong> ${phase.support.join(', ')}</p>
      `;
    }
    
    if (phase.note) {
      phaseContent += `
        <p><strong>Nota:</strong> <em>${phase.note}</em></p>
      `;
    }
    
    if (phase.maintenance) {
      phaseContent += `
        <p><strong>Manutenção:</strong> ${phase.maintenance}</p>
      `;
    }
    
    phaseContent += `
      </div>
    `;
    
    phaseCard.innerHTML = phaseContent;
    container.appendChild(phaseCard);
  });
}

function setupProtocolActions() {
  const startProtocolBtn = document.getElementById('startProtocol');
  const startAntiCandidaBtn = document.getElementById('startAntiCandida');
  
  if (startProtocolBtn) {
    startProtocolBtn.addEventListener('click', () => {
      startProtocol('reset_21_dias');
    });
  }
  
  if (startAntiCandidaBtn) {
    startAntiCandidaBtn.addEventListener('click', () => {
      startProtocol('anti_candida');
    });
  }
}

function startProtocol(protocolType) {
  const protocolName = protocolType === 'reset_21_dias' ? 'Reset 21 Dias' : 'Anti-Candida';
  
  if (confirm(`Deseja iniciar o protocolo ${protocolName}?`)) {
    appState.currentProtocol = protocolType;
    appState.startDate = new Date().toISOString();
    appState.userProgress.currentProtocol = protocolName;
    
    updateDashboardStats();
    alert(`Protocolo ${protocolName} iniciado! Acompanhe o seu progresso na secção de progresso.`);
  }
}

// Progress Tracking
function setupProgress() {
  setupProgressTabs();
  setupDailyForm();
  setupEnergySliders();
  renderWeeklyStats();
  setupProgressChart();
}

function setupProgressTabs() {
  const progressTabs = document.querySelectorAll('.progress-tabs .tab-btn');
  progressTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabType = tab.getAttribute('data-tab');
      
      // Update active tab
      progressTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show/hide content
      document.getElementById('daily').style.display = tabType === 'daily' ? 'block' : 'none';
      document.getElementById('weekly').style.display = tabType === 'weekly' ? 'block' : 'none';
      document.getElementById('analytics').style.display = tabType === 'analytics' ? 'block' : 'none';
      
      if (tabType === 'analytics') {
        updateProgressChart();
      }
    });
  });
}

function setupDailyForm() {
  const dailyForm = document.getElementById('dailyForm');
  if (dailyForm) {
    dailyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      saveDailyLog();
    });
  }
}

function setupEnergySliders() {
  const energySliders = document.querySelectorAll('.energy-slider');
  energySliders.forEach(slider => {
    slider.addEventListener('input', (e) => {
      const valueSpan = e.target.parentNode.querySelector('.energy-value');
      if (valueSpan) {
        valueSpan.textContent = e.target.value;
      }
    });
  });
}

function saveDailyLog() {
  const form = document.getElementById('dailyForm');
  const formData = new FormData(form);
  
  const dailyLog = {
    date: new Date().toISOString().split('T')[0],
    bowelMovements: parseInt(formData.get('bowelMovements')) || 0,
    consistency: formData.get('consistency') || '',
    energyMorning: parseInt(formData.get('energyMorning')) || 5,
    energyAfternoon: parseInt(formData.get('energyAfternoon')) || 5,
    energyEvening: parseInt(formData.get('energyEvening')) || 5,
    digestionFeeling: formData.get('digestionFeeling') || '',
    gasLevel: parseInt(formData.get('gasLevel')) || 5
  };
  
  // Remove existing log for today if any
  appState.dailyLogs = appState.dailyLogs.filter(log => log.date !== dailyLog.date);
  
  // Add new log
  appState.dailyLogs.push(dailyLog);
  
  // Update progress
  appState.userProgress.completedTasks++;
  updateDashboardStats();
  
  alert('Registo diário guardado com sucesso!');
  
  // Reset form
  form.reset();
  // Reset energy sliders display
  const energySliders = form.querySelectorAll('.energy-slider');
  energySliders.forEach(slider => {
    const valueSpan = slider.parentNode.querySelector('.energy-value');
    if (valueSpan) {
      valueSpan.textContent = '5';
    }
  });
}

function renderWeeklyStats() {
  const container = document.getElementById('weeklyStats');
  if (!container) return;
  
  if (appState.dailyLogs.length === 0) {
    container.innerHTML = '<p>Nenhum registo encontrado. Comece a registar os seus dados diários.</p>';
    return;
  }
  
  // Calculate weekly averages
  const lastWeekLogs = appState.dailyLogs.slice(-7);
  
  const avgEnergyMorning = lastWeekLogs.reduce((sum, log) => sum + log.energyMorning, 0) / lastWeekLogs.length;
  const avgBowelMovements = lastWeekLogs.reduce((sum, log) => sum + log.bowelMovements, 0) / lastWeekLogs.length;
  const avgGasLevel = lastWeekLogs.reduce((sum, log) => sum + log.gasLevel, 0) / lastWeekLogs.length;
  
  container.innerHTML = `
    <div class="weekly-stat">
      <h4>Energia Matinal</h4>
      <p>${avgEnergyMorning.toFixed(1)}/10</p>
    </div>
    <div class="weekly-stat">
      <h4>Evacuações/Dia</h4>
      <p>${avgBowelMovements.toFixed(1)}</p>
    </div>
    <div class="weekly-stat">
      <h4>Nível de Gases</h4>
      <p>${avgGasLevel.toFixed(1)}/10</p>
    </div>
    <div class="weekly-stat">
      <h4>Registos Esta Semana</h4>
      <p>${lastWeekLogs.length}</p>
    </div>
  `;
}

function setupProgressChart() {
  // Chart will be initialized when analytics tab is clicked
}

function updateProgressChart() {
  const canvas = document.getElementById('progressChart');
  if (!canvas || appState.dailyLogs.length === 0) return;
  
  const ctx = canvas.getContext('2d');
  
  // Prepare data for the last 14 days
  const last14Days = appState.dailyLogs.slice(-14);
  
  const labels = last14Days.map(log => {
    const date = new Date(log.date);
    return `${date.getDate()}/${date.getMonth() + 1}`;
  });
  
  const energyData = last14Days.map(log => log.energyMorning);
  const bowelData = last14Days.map(log => log.bowelMovements);
  
  // Destroy existing chart if any
  if (window.progressChart) {
    window.progressChart.destroy();
  }
  
  window.progressChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Energia Matinal',
          data: energyData,
          borderColor: '#1FB8CD',
          backgroundColor: 'rgba(31, 184, 205, 0.1)',
          tension: 0.1
        },
        {
          label: 'Evacuações/Dia',
          data: bowelData,
          borderColor: '#FFC185',
          backgroundColor: 'rgba(255, 193, 133, 0.1)',
          tension: 0.1,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: {
            display: true,
            text: 'Energia (1-10)'
          },
          min: 0,
          max: 10
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: {
            display: true,
            text: 'Evacuações/Dia'
          },
          min: 0,
          grid: {
            drawOnChartArea: false
          }
        }
      },
      plugins: {
        title: {
          display: true,
          text: 'Progresso dos Últimos 14 Dias'
        }
      }
    }
  });
}

// Modal System
function setupModal() {
  const modal = document.getElementById('infoModal');
  const closeBtn = document.querySelector('.modal-close');
  
  if (closeBtn) {
    closeBtn.addEventListener('click', hideModal);
  }
  
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        hideModal();
      }
    });
  }
  
  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideModal();
    }
  });
}

function showModal(content) {
  const modal = document.getElementById('infoModal');
  const modalBody = document.getElementById('modalBody');
  
  if (modal && modalBody) {
    modalBody.innerHTML = content;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function hideModal() {
  const modal = document.getElementById('infoModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Data Persistence (using JavaScript variables instead of localStorage)
function loadAppState() {
  // Simulate loading saved data
  // In a real app, this would load from localStorage or a server
  
  // Set some default values to show functionality
  appState.userProgress.daysActive = Math.floor(Math.random() * 30);
  appState.userProgress.completedTasks = Math.floor(Math.random() * 20);
  
  // Add some sample daily logs
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    appState.dailyLogs.push({
      date: date.toISOString().split('T')[0],
      bowelMovements: Math.floor(Math.random() * 4) + 1,
      consistency: ['formed', 'soft', 'liquid'][Math.floor(Math.random() * 3)],
      energyMorning: Math.floor(Math.random() * 5) + 5,
      energyAfternoon: Math.floor(Math.random() * 5) + 4,
      energyEvening: Math.floor(Math.random() * 5) + 3,
      digestionFeeling: ['light', 'normal', 'heavy'][Math.floor(Math.random() * 3)],
      gasLevel: Math.floor(Math.random() * 4) + 3
    });
  }
  
  // Add some sample beet test results
  for (let i = 0; i < 3; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - (i * 7));
    
    appState.beetTestHistory.push({
      date: date.toISOString(),
      consumptionTime: date.toISOString(),
      colorationTime: new Date(date.getTime() + (Math.random() * 48 + 12) * 3600000).toISOString(),
      transitHours: Math.random() * 48 + 12
    });
  }
}

function saveAppState() {
  // In a real app, this would save to localStorage or a server
  // For now, data persists only during the session
}

// Utility Functions
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-PT');
}

function formatTime(dateString) {
  const date = new Date(dateString);
  return date.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
}

// Clay Therapy Functions
function setupClayTherapy() {
  setupClayTabs();
  renderClayTypes();
  setupInternalProtocol();
  setupExternalApplications();
  setupClayProtocols();
}

function setupClayTabs() {
  const clayTabs = document.querySelectorAll('.clay-tabs .tab-btn');
  clayTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabType = tab.getAttribute('data-tab');
      
      // Update active tab
      clayTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show/hide content
      document.getElementById('clayTypes').style.display = tabType === 'types' ? 'block' : 'none';
      document.getElementById('clayInternal').style.display = tabType === 'internal' ? 'block' : 'none';
      document.getElementById('clayExternal').style.display = tabType === 'external' ? 'block' : 'none';
      document.getElementById('clayProtocols').style.display = tabType === 'protocols' ? 'block' : 'none';
    });
  });
}

function renderClayTypes() {
  const container = document.getElementById('clayTypesGrid');
  if (!container) return;
  
  container.innerHTML = '';
  
  Object.entries(appData.clayTherapy.types).forEach(([key, clay]) => {
    const clayCard = document.createElement('div');
    clayCard.className = 'card clay-type-card';
    
    let compositionHTML = '';
    if (clay.composition) {
      compositionHTML = `
        <div class="composition">
          <h5>Composição:</h5>
          <ul>
            ${Object.entries(clay.composition).map(([mineral, desc]) => 
              `<li><strong>${mineral}:</strong> ${desc}</li>`
            ).join('')}
          </ul>
        </div>
      `;
    }
    
    clayCard.innerHTML = `
      <div class="card__body">
        <h4>${clay.name}</h4>
        ${compositionHTML}
        <div class="properties">
          <h5>Propriedades:</h5>
          <ul>
            ${clay.properties.map(prop => `<li>${prop}</li>`).join('')}
          </ul>
        </div>
        <div class="best-for">
          <h5>Melhor para:</h5>
          <ul>
            ${clay.bestFor.map(use => `<li>${use}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
    
    container.appendChild(clayCard);
  });
}

function setupInternalProtocol() {
  const container = document.getElementById('internalSteps');
  if (!container) return;
  
  const protocol = appData.clayTherapy.internalUse;
  
  container.innerHTML = `
    <div class="protocol-step">
      <h5>Preparação:</h5>
      <p>${protocol.preparation}</p>
    </div>
    <div class="protocol-progression">
      <h5>Progressão do Protocolo:</h5>
      <ul>
        <li><strong>Semana 1:</strong> ${protocol.progression.week1}</li>
        <li><strong>Semana 2:</strong> ${protocol.progression.week2}</li>
        <li><strong>Semanas 3-4:</strong> ${protocol.progression.week3_4}</li>
        <li><strong>Pausa:</strong> ${protocol.progression.pause}</li>
      </ul>
    </div>
    <div class="protocol-timing">
      <h5>Timing:</h5>
      <p>${protocol.timing}</p>
    </div>
  `;
  
  // Setup dosage calculator
  const calculateBtn = document.getElementById('calculateDosage');
  if (calculateBtn) {
    calculateBtn.addEventListener('click', calculateClayDosage);
  }
}

function calculateClayDosage() {
  const weight = parseFloat(document.getElementById('bodyWeight').value);
  const week = document.getElementById('protocolWeek').value;
  const resultDiv = document.getElementById('dosageResult');
  
  if (!weight || weight < 30 || weight > 150) {
    alert('Por favor, insira um peso válido entre 30-150 kg.');
    return;
  }
  
  // Basic dosage calculation: 1g clay per 10kg body weight
  const baseAmount = Math.round(weight / 10);
  let dosage, instructions;
  
  switch(week) {
    case '1':
      dosage = `${baseAmount}g de argila em ${baseAmount * 20}ml de água`;
      instructions = "Beber apenas a água de cima, deixar sedimento";
      break;
    case '2':
      dosage = `${baseAmount}g de argila em ${baseAmount * 20}ml de água`;
      instructions = "Misturar e beber tudo, incluindo sedimento";
      break;
    case '3':
      dosage = `${Math.round(baseAmount * 1.5)}g de argila em ${Math.round(baseAmount * 25)}ml de água`;
      instructions = "Dose completa, misturar bem e beber tudo";
      break;
  }
  
  resultDiv.innerHTML = `
    <div class="dosage-recommendation">
      <h5>Dosagem Recomendada:</h5>
      <p><strong>${dosage}</strong></p>
      <p><em>${instructions}</em></p>
      <div class="important-notes">
        <h6>Notas Importantes:</h6>
        <ul>
          <li>Preparar de véspera (8-12h antes)</li>
          <li>Usar colher de madeira ou plástico</li>
          <li>Tomar em jejum, 1h antes do pequeno-almoço</li>
          <li>Beber 2L extra de água por dia</li>
          <li>Parar medicamentos 2h antes e depois</li>
        </ul>
      </div>
    </div>
  `;
  
  resultDiv.style.display = 'block';
  
  // Save dosage to state
  appState.clayTherapy.currentDosage = {
    weight: weight,
    week: week,
    dosage: dosage,
    date: new Date().toISOString()
  };
}

function setupExternalApplications() {
  const container = document.getElementById('externalApplications');
  if (!container) return;
  
  const applications = [
    {
      name: "Cataplasma Abdominal",
      preparation: appData.clayTherapy.externalUse.poultices.preparation,
      use: appData.clayTherapy.externalUse.poultices.applications.abdominal,
      benefits: ["Reduz inflamação", "Absorve toxinas", "Melhora digestão"]
    },
    {
      name: "Tratamento de Pele",
      preparation: appData.clayTherapy.externalUse.poultices.preparation,
      use: appData.clayTherapy.externalUse.poultices.applications.skin,
      benefits: ["Purifica pele", "Reduz acne", "Cicatriza feridas"]
    },
    {
      name: "Banho Desintoxicante",
      preparation: appData.clayTherapy.externalUse.baths.detox,
      use: `Frequência: ${appData.clayTherapy.externalUse.baths.frequency}`,
      benefits: ["Desintoxica corpo", "Relaxa músculos", "Melhora circulação"]
    }
  ];
  
  container.innerHTML = applications.map(app => `
    <div class="card application-card">
      <div class="card__body">
        <h4>${app.name}</h4>
        <div class="preparation">
          <h5>Preparação:</h5>
          <p>${app.preparation}</p>
        </div>
        <div class="usage">
          <h5>Uso:</h5>
          <p>${app.use}</p>
        </div>
        <div class="benefits">
          <h5>Benefícios:</h5>
          <ul>
            ${app.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `).join('');
}

function setupClayProtocols() {
  const container = document.getElementById('clayProtocolsGrid');
  if (!container) return;
  
  const protocols = [
    {
      condition: "Gases e Fermentação",
      description: appData.clayTherapy.internalUse.conditions.gases,
      duration: "21 dias",
      dosage: "1 colher chá/dia"
    },
    {
      condition: "Diarreia e Infecções",
      description: appData.clayTherapy.internalUse.conditions.diarrhea,
      duration: "7-14 dias",
      dosage: "2 colheres chá/dia"
    },
    {
      condition: "Metais Pesados",
      description: appData.clayTherapy.internalUse.conditions.heavyMetals,
      duration: "3-6 meses",
      dosage: "1 colher chá/dia com pausas"
    }
  ];
  
  container.innerHTML = protocols.map(protocol => `
    <div class="card protocol-card">
      <div class="card__body">
        <h4>${protocol.condition}</h4>
        <p>${protocol.description}</p>
        <div class="protocol-details">
          <p><strong>Duração:</strong> ${protocol.duration}</p>
          <p><strong>Dosagem:</strong> ${protocol.dosage}</p>
        </div>
        <button class="btn btn--primary" onclick="startClayProtocol('${protocol.condition.toLowerCase().replace(/\s+/g, '_')}')">Iniciar Protocolo</button>
      </div>
    </div>
  `).join('');
}

// Natural Hygiene Functions
function setupNaturalHygiene() {
  setupHygieneTabs();
  setupToothpasteCreator();
  setupDeodorantCreator();
  setupOilPullingTracker();
  setupCleaningRecipes();
}

function setupHygieneTabs() {
  const hygieneTabs = document.querySelectorAll('.hygiene-tabs .tab-btn');
  hygieneTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabType = tab.getAttribute('data-tab');
      
      // Update active tab
      hygieneTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show/hide content
      document.getElementById('toothpaste').style.display = tabType === 'toothpaste' ? 'block' : 'none';
      document.getElementById('deodorant').style.display = tabType === 'deodorant' ? 'block' : 'none';
      document.getElementById('oilpulling').style.display = tabType === 'oilpulling' ? 'block' : 'none';
      document.getElementById('cleaning').style.display = tabType === 'cleaning' ? 'block' : 'none';
    });
  });
}

function setupToothpasteCreator() {
  const generateBtn = document.getElementById('generateToothpaste');
  const quantitySlider = document.getElementById('toothpasteQuantity');
  const quantityDisplay = document.getElementById('quantityDisplay');
  
  if (quantitySlider && quantityDisplay) {
    quantitySlider.addEventListener('input', (e) => {
      quantityDisplay.textContent = `${e.target.value}x`;
    });
  }
  
  if (generateBtn) {
    generateBtn.addEventListener('click', generateToothpasteRecipe);
  }
}

function generateToothpasteRecipe() {
  const type = document.getElementById('toothpasteType').value;
  const quantity = parseInt(document.getElementById('toothpasteQuantity').value);
  const outputDiv = document.getElementById('toothpasteRecipe');
  
  const recipe = appData.naturalHygiene.toothpaste[type];
  if (!recipe) return;
  
  const multipliedIngredients = recipe.ingredients.map(ingredient => {
    return ingredient.replace(/(\d+)/g, (match) => {
      return (parseInt(match) * quantity).toString();
    });
  });
  
  outputDiv.innerHTML = `
    <div class="recipe-result">
      <h4>${recipe.name}</h4>
      <div class="ingredients">
        <h5>Ingredientes:</h5>
        <ul>
          ${multipliedIngredients.map(ing => `<li>${ing}</li>`).join('')}
        </ul>
      </div>
      <div class="preparation">
        <h5>Preparação:</h5>
        <p>${recipe.preparation}</p>
      </div>
      ${recipe.use ? `<div class="usage"><h5>Uso:</h5><p>${recipe.use}</p></div>` : ''}
      ${recipe.frequency ? `<div class="frequency"><h5>Frequência:</h5><p>${recipe.frequency}</p></div>` : ''}
    </div>
  `;
}

function setupOilPullingTracker() {
  let timerInterval;
  let timeLeft = 15 * 60; // 15 minutes in seconds
  
  const startBtn = document.getElementById('startTimer');
  const pauseBtn = document.getElementById('pauseTimer');
  const resetBtn = document.getElementById('resetTimer');
  const timerDisplay = document.getElementById('timerDisplay');
  const savePullingBtn = document.getElementById('saveOilPulling');
  
  function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    if (timerDisplay) {
      timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
  }
  
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (timerInterval) clearInterval(timerInterval);
      
      timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
          clearInterval(timerInterval);
          alert('Oil Pulling completo! Cuspa o óleo e enxague com água morna e sal.');
          timeLeft = 15 * 60;
          updateTimerDisplay();
        }
      }, 1000);
    });
  }
  
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    });
  }
  
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (timerInterval) clearInterval(timerInterval);
      timeLeft = 15 * 60;
      updateTimerDisplay();
      timerInterval = null;
    });
  }
  
  // Setup benefits tracking
  const benefitsContainer = document.getElementById('benefitsTracking');
  if (benefitsContainer) {
    const benefits = ['Redução placa', 'Melhoria gengivite', 'Hálito fresco', 'Dentes mais brancos', 'Fortalecimento esmalte'];
    
    benefitsContainer.innerHTML = benefits.map(benefit => `
      <div class="benefit-checkbox">
        <label>
          <input type="checkbox" name="benefit" value="${benefit}">
          ${benefit}
        </label>
      </div>
    `).join('');
  }
  
  if (savePullingBtn) {
    savePullingBtn.addEventListener('click', saveOilPullingSession);
  }
  
  renderOilPullingHistory();
}

function saveOilPullingSession() {
  const oilType = document.getElementById('oilType').value;
  const benefits = Array.from(document.querySelectorAll('input[name="benefit"]:checked')).map(cb => cb.value);
  
  const session = {
    date: new Date().toISOString(),
    oil: oilType,
    duration: 15, // minutes
    benefits: benefits
  };
  
  appState.naturalHygiene.oilPullingHistory.push(session);
  
  // Clear form
  document.querySelectorAll('input[name="benefit"]:checked').forEach(cb => cb.checked = false);
  
  alert('Sessão de Oil Pulling registada!');
  renderOilPullingHistory();
}

function renderOilPullingHistory() {
  const container = document.getElementById('oilPullingHistory');
  if (!container) return;
  
  const history = appState.naturalHygiene.oilPullingHistory.slice(-30); // Last 30 sessions
  
  if (history.length === 0) {
    container.innerHTML = '<p>Nenhuma sessão registada ainda.</p>';
    return;
  }
  
  container.innerHTML = history.reverse().map(session => {
    const date = new Date(session.date).toLocaleDateString('pt-PT');
    return `
      <div class="history-item">
        <strong>${date}</strong> - ${session.oil} (${session.duration}min)
        ${session.benefits.length > 0 ? `<br><small>Benefícios: ${session.benefits.join(', ')}</small>` : ''}
      </div>
    `;
  }).join('');
}

// Make some functions available globally for onclick handlers
window.removeSymptom = removeSymptom;
window.showTreatmentDetails = showTreatmentDetails;
window.showModal = showModal;
window.hideModal = hideModal;
window.startClayProtocol = startClayProtocol;

function startClayProtocol(protocolType) {
  const protocolName = protocolType.replace(/_/g, ' ');
  if (confirm(`Deseja iniciar o protocolo de argila para ${protocolName}?`)) {
    appState.clayTherapy.treatmentHistory.push({
      protocol: protocolType,
      startDate: new Date().toISOString(),
      status: 'active'
    });
    alert(`Protocolo de argila para ${protocolName} iniciado!`);
  }
}

// pH Balance Functions
function setupPhBalance() {
  renderPhEducation();
  setupPhTesting();
  setupPhFoods();
  setupPhChart();
}

function renderPhEducation() {
  const acidosisContainer = document.getElementById('acidosisEffects');
  const alkalineContainer = document.getElementById('alkalineEffects');
  const materialsContainer = document.getElementById('testingMaterials');
  
  if (acidosisContainer) {
    acidosisContainer.innerHTML = appData.phBalance.acidosisPromotes.map(effect => `<li>${effect}</li>`).join('');
  }
  
  if (alkalineContainer) {
    alkalineContainer.innerHTML = appData.phBalance.alkalinePromotes.map(effect => `<li>${effect}</li>`).join('');
  }
  
  if (materialsContainer) {
    materialsContainer.innerHTML = appData.phBalance.homeTesting.materials.map(material => `<li>${material}</li>`).join('');
  }
}

function setupPhTesting() {
  const saveBtn = document.getElementById('savePHTest');
  const phValue = document.getElementById('phValue');
  
  if (saveBtn) {
    saveBtn.addEventListener('click', savePHTest);
  }
  
  if (phValue) {
    phValue.addEventListener('input', interpretPH);
  }
  
  renderPhHistory();
}

function savePHTest() {
  const testDate = document.getElementById('phTestDate').value;
  const phValue = parseFloat(document.getElementById('phValue').value);
  
  if (!testDate || !phValue) {
    alert('Por favor, preencha a data e o valor do pH.');
    return;
  }
  
  const phTest = {
    date: testDate,
    value: phValue,
    interpretation: getPhInterpretation(phValue)
  };
  
  appState.phBalance.testHistory.push(phTest);
  appState.phBalance.currentLevel = phValue;
  
  alert('Teste de pH registado!');
  
  // Clear form
  document.getElementById('phTestDate').value = '';
  document.getElementById('phValue').value = '';
  
  renderPhHistory();
  updatePhChart();
}

function getPhInterpretation(value) {
  const interpretation = appData.phBalance.homeTesting.interpretation;
  
  if (value < 6.0) {
    return {
      status: 'acidosis',
      message: interpretation.acidosis,
      recommendations: ['Aumentar alimentos alcalinizantes', 'Reduzir carne e açúcar', 'Beber água com limão', 'Suplementar magnésio']
    };
  } else if (value >= 6.0 && value < 6.5) {
    return {
      status: 'acceptable',
      message: interpretation.acceptable,
      recommendations: ['Manter dieta equilibrada', 'Aumentar vegetais', 'Monitorar regularmente']
    };
  } else if (value >= 6.5 && value <= 7.0) {
    return {
      status: 'ideal',
      message: interpretation.ideal,
      recommendations: ['Manter hábitos atuais', 'Continuar monitoramento']
    };
  } else {
    return {
      status: 'too_alkaline',
      message: interpretation.tooAlkaline,
      recommendations: ['Consultar profissional de saúde', 'Verificar possível infecção', 'Reduzir suplementos alcalinos']
    };
  }
}

function interpretPH() {
  const phValue = parseFloat(document.getElementById('phValue').value);
  const interpretationDiv = document.getElementById('phInterpretation');
  
  if (!phValue || !interpretationDiv) return;
  
  const interpretation = getPhInterpretation(phValue);
  
  let statusClass = '';
  switch(interpretation.status) {
    case 'acidosis': statusClass = 'text-error'; break;
    case 'acceptable': statusClass = 'text-warning'; break;
    case 'ideal': statusClass = 'text-success'; break;
    case 'too_alkaline': statusClass = 'text-warning'; break;
  }
  
  interpretationDiv.innerHTML = `
    <div class="ph-result ${statusClass}">
      <h4>Interpretação: pH ${phValue}</h4>
      <p><strong>${interpretation.message}</strong></p>
      <div class="recommendations">
        <h5>Recomendações:</h5>
        <ul>
          ${interpretation.recommendations.map(rec => `<li>${rec}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

function renderPhHistory() {
  // Will update pH chart when history changes
  updatePhChart();
}

function updatePhChart() {
  const canvas = document.getElementById('phChart');
  if (!canvas || appState.phBalance.testHistory.length === 0) return;
  
  const ctx = canvas.getContext('2d');
  
  const history = appState.phBalance.testHistory.slice(-30); // Last 30 tests
  
  const labels = history.map(test => {
    const date = new Date(test.date);
    return `${date.getDate()}/${date.getMonth() + 1}`;
  });
  
  const data = history.map(test => test.value);
  
  // Destroy existing chart
  if (window.phChart) {
    window.phChart.destroy();
  }
  
  window.phChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'pH Urina Matinal',
        data: data,
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        tension: 0.1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          min: 5.5,
          max: 7.5,
          ticks: {
            stepSize: 0.1
          }
        }
      },
      plugins: {
        annotation: {
          annotations: {
            idealLine: {
              type: 'line',
              yMin: 6.5,
              yMax: 7.0,
              borderColor: 'green',
              borderWidth: 2,
              label: {
                content: 'Zona Ideal',
                enabled: true
              }
            }
          }
        }
      }
    }
  });
}

function setupPhFoods() {
  const phTabs = document.querySelectorAll('.ph-tabs .tab-btn');
  phTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabType = tab.getAttribute('data-tab');
      
      // Update active tab
      phTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show/hide content
      document.getElementById('acidifyingFoods').style.display = tabType === 'acidifying' ? 'block' : 'none';
      document.getElementById('alkalizingFoods').style.display = tabType === 'alkalizing' ? 'block' : 'none';
    });
  });
  
  renderPhFoods();
}

function renderPhFoods() {
  const acidifyingGrid = document.getElementById('acidifyingGrid');
  const alkalizingGrid = document.getElementById('alkalizingGrid');
  
  if (acidifyingGrid) {
    acidifyingGrid.innerHTML = '';
    Object.entries(appData.phBalance.foods.acidifying).forEach(([level, foods]) => {
      const levelCard = document.createElement('div');
      levelCard.className = 'card ph-food-level';
      levelCard.innerHTML = `
        <div class="card__body">
          <h4>Nível ${level.charAt(0).toUpperCase() + level.slice(1)}</h4>
          <ul>
            ${foods.map(food => `<li>${food}</li>`).join('')}
          </ul>
        </div>
      `;
      acidifyingGrid.appendChild(levelCard);
    });
  }
  
  if (alkalizingGrid) {
    alkalizingGrid.innerHTML = '';
    Object.entries(appData.phBalance.foods.alkalizing).forEach(([level, foods]) => {
      const levelCard = document.createElement('div');
      levelCard.className = 'card ph-food-level';
      levelCard.innerHTML = `
        <div class="card__body">
          <h4>Nível ${level.charAt(0).toUpperCase() + level.slice(1)}</h4>
          <ul>
            ${foods.map(food => `<li>${food}</li>`).join('')}
          </ul>
        </div>
      `;
      alkalizingGrid.appendChild(levelCard);
    });
  }
}

// Spiritual Practices Functions
function setupSpiritual() {
  setupSpiritualTabs();
  setupEmotionalAssessment();
  setupManifestation();
  setupDailyPractices();
  setupAffirmations();
}

function setupSpiritualTabs() {
  const spiritualTabs = document.querySelectorAll('.spiritual-tabs .tab-btn');
  spiritualTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabType = tab.getAttribute('data-tab');
      
      // Update active tab
      spiritualTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show/hide content
      document.getElementById('emotional-digestion').style.display = tabType === 'emotional-digestion' ? 'block' : 'none';
      document.getElementById('manifestation').style.display = tabType === 'manifestation' ? 'block' : 'none';
      document.getElementById('daily-practices').style.display = tabType === 'daily-practices' ? 'block' : 'none';
      document.getElementById('affirmations').style.display = tabType === 'affirmations' ? 'block' : 'none';
    });
  });
}

function setupEmotionalAssessment() {
  const undigestedList = document.getElementById('undigestedList');
  const questionsContainer = document.getElementById('assessmentQuestions');
  const assessmentForm = document.getElementById('emotionalAssessment');
  
  if (undigestedList) {
    undigestedList.innerHTML = appData.spiritualPractices.emotionalDigestion.undigestedSituations.map(situation => `<li>${situation}</li>`).join('');
  }
  
  if (questionsContainer) {
    questionsContainer.innerHTML = appData.spiritualPractices.emotionalDigestion.assessmentQuestions.map((q, index) => `
      <div class="form-group">
        <label>${q.question}</label>
        <input type="range" name="question_${index}" min="${q.min}" max="${q.max}" value="5" class="form-control">
        <div class="range-labels">
          <span>Discordo (${q.min})</span>
          <span>Concordo (${q.max})</span>
        </div>
      </div>
    `).join('');
  }
  
  if (assessmentForm) {
    assessmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      processEmotionalAssessment();
    });
  }
}

function processEmotionalAssessment() {
  const formData = new FormData(document.getElementById('emotionalAssessment'));
  const answers = [];
  
  for (let [key, value] of formData.entries()) {
    if (key.startsWith('question_')) {
      answers.push(parseInt(value));
    }
  }
  
  const average = answers.reduce((sum, val) => sum + val, 0) / answers.length;
  const resultDiv = document.getElementById('emotionalResult');
  
  let interpretation, recommendations;
  
  if (average < 4) {
    interpretation = "Há aspectos emocionais importantes a trabalhar que podem estar a afetar a sua digestão.";
    recommendations = [
      "Considere terapia ou aconselhamento",
      "Pratique journaling diário",
      "Meditação focada no perdão",
      "Exercícios de respiração profunda",
      "Tempo na natureza para reflexão"
    ];
  } else if (average < 7) {
    interpretation = "Tem uma base emocional razoável, mas há espaço para melhorias.";
    recommendations = [
      "Continue práticas de autocuidado",
      "Implemente rotina de gratidão",
      "Pratique comunicação assertiva",
      "Dedique tempo a hobbies que gosta"
    ];
  } else {
    interpretation = "Tem uma excelente saúde emocional que apoia a sua digestão física.";
    recommendations = [
      "Mantenha as práticas atuais",
      "Considere ajudar outros na jornada",
      "Aprofunde práticas espirituais",
      "Partilhe a sua experiência"
    ];
  }
  
  resultDiv.innerHTML = `
    <div class="assessment-result">
      <h4>Resultado da Avaliação (${average.toFixed(1)}/10)</h4>
      <p>${interpretation}</p>
      <div class="recommendations">
        <h5>Recomendações:</h5>
        <ul>
          ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
  
  resultDiv.style.display = 'block';
}

function setupManifestation() {
  const lowVibContainer = document.getElementById('lowVibrationExamples');
  const highVibContainer = document.getElementById('highVibrationExamples');
  const manifestationForm = document.getElementById('manifestationForm');
  
  if (lowVibContainer) {
    const lowVib = appData.spiritualPractices.manifestation.lowVibration;
    lowVibContainer.innerHTML = `
      <div class="vibration-examples">
        <h5>Linguagem:</h5>
        <ul>${lowVib.language.map(lang => `<li>${lang}</li>`).join('')}</ul>
        <h5>Emoções:</h5>
        <ul>${lowVib.emotions.map(emo => `<li>${emo}</li>`).join('')}</ul>
        <p><strong>Resultado:</strong> ${lowVib.result}</p>
      </div>
    `;
  }
  
  if (highVibContainer) {
    const highVib = appData.spiritualPractices.manifestation.highVibration;
    highVibContainer.innerHTML = `
      <div class="vibration-examples">
        <h5>Linguagem:</h5>
        <ul>${highVib.language.map(lang => `<li>${lang}</li>`).join('')}</ul>
        <h5>Emoções:</h5>
        <ul>${highVib.emotions.map(emo => `<li>${emo}</li>`).join('')}</ul>
        <p><strong>Resultado:</strong> ${highVib.result}</p>
      </div>
    `;
  }
  
  // Setup range slider display
  const rangeInputs = document.querySelectorAll('#manifestationForm input[type="range"]');
  rangeInputs.forEach(input => {
    input.addEventListener('input', (e) => {
      const valueSpan = e.target.parentNode.querySelector('.range-value');
      if (valueSpan) {
        valueSpan.textContent = e.target.value;
      }
    });
  });
  
  if (manifestationForm) {
    manifestationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      saveManifestation();
    });
  }
}

function saveManifestation() {
  const formData = new FormData(document.getElementById('manifestationForm'));
  
  const manifestationEntry = {
    date: new Date().toISOString().split('T')[0],
    feeling: parseInt(formData.get('feeling')),
    affirmations: formData.get('affirmations'),
    visualization: formData.get('visualization')
  };
  
  appState.spiritual.manifestationLog.push(manifestationEntry);
  
  alert('Registo de manifestação guardado!');
  
  // Reset form
  document.getElementById('manifestationForm').reset();
  document.querySelector('#manifestationForm .range-value').textContent = '5';
}

// Emergency Functions
function setupEmergency() {
  renderEmergencyGrid();
  renderEmergencyKit();
}

function renderEmergencyGrid() {
  const container = document.getElementById('emergencyGrid');
  if (!container) return;
  
  container.innerHTML = '';
  
  Object.entries(appData.emergencyProtocols).forEach(([key, protocol]) => {
    const emergencyCard = document.createElement('div');
    emergencyCard.className = `card emergency-card urgency-${protocol.urgency.toLowerCase().replace(/\s+/g, '-')}`;
    
    emergencyCard.innerHTML = `
      <div class="card__body">
        <h4>${protocol.name}</h4>
        <div class="urgency-badge urgency-${protocol.urgency.toLowerCase().replace(/\s+/g, '-')}">
          Urgência: ${protocol.urgency}
        </div>
        <p>Clique para ver protocolo de emergência</p>
      </div>
    `;
    
    emergencyCard.addEventListener('click', () => showEmergencyProtocol(key));
    container.appendChild(emergencyCard);
  });
}

function showEmergencyProtocol(protocolKey) {
  const protocol = appData.emergencyProtocols[protocolKey];
  if (!protocol) return;
  
  const protocolDiv = document.getElementById('emergencyProtocol');
  const titleDiv = document.getElementById('protocolTitle');
  const urgencyDiv = document.getElementById('urgencyLevel');
  const immediateDiv = document.getElementById('immediateActions');
  const shortTermDiv = document.getElementById('shortTermActions');
  const supportDiv = document.getElementById('supportMeasures');
  const seekHelpDiv = document.getElementById('seekHelpSigns');
  
  if (titleDiv) titleDiv.textContent = protocol.name;
  
  if (urgencyDiv) {
    urgencyDiv.className = `urgency-level urgency-${protocol.urgency.toLowerCase().replace(/\s+/g, '-')}`;
    urgencyDiv.textContent = `Nível de Urgência: ${protocol.urgency}`;
  }
  
  if (immediateDiv) {
    immediateDiv.innerHTML = protocol.immediate.map(action => `<li>${action}</li>`).join('');
  }
  
  if (shortTermDiv) {
    shortTermDiv.innerHTML = protocol.shortTerm.map(action => `<li>${action}</li>`).join('');
  }
  
  if (supportDiv) {
    supportDiv.innerHTML = protocol.support.map(action => `<li>${action}</li>`).join('');
  }
  
  if (seekHelpDiv) {
    seekHelpDiv.innerHTML = protocol.seekHelp.map(sign => `<li>${sign}</li>`).join('');
  }
  
  if (protocolDiv) {
    protocolDiv.style.display = 'block';
  }
  
  // Log protocol usage
  appState.emergency.protocolsUsed.push({
    protocol: protocolKey,
    timestamp: new Date().toISOString()
  });
}

function renderEmergencyKit() {
  const container = document.getElementById('emergencyKit');
  if (!container) return;
  
  container.innerHTML = appData.emergencyKit.map(item => `
    <div class="kit-item">
      <label>
        <input type="checkbox" onchange="updateKitStatus('${item}', this.checked)">
        ${item}
      </label>
    </div>
  `).join('');
}

function updateKitStatus(item, hasItem) {
  appState.emergency.kitStatus[item] = hasItem;
}

// Water Kefir Functions
function setupWaterKefir() {
  setupKefirTabs();
  renderKefirProcess();
  setupKefirTimer();
  setupKefirQuality();
  renderKefirTroubleshooting();
}

function setupKefirTabs() {
  const kefirTabs = document.querySelectorAll('.kefir-tabs .tab-btn');
  kefirTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabType = tab.getAttribute('data-tab');
      
      // Update active tab
      kefirTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show/hide content
      document.getElementById('kefirProcess').style.display = tabType === 'process' ? 'block' : 'none';
      document.getElementById('kefirMonitoring').style.display = tabType === 'monitoring' ? 'block' : 'none';
      document.getElementById('kefirTroubleshooting').style.display = tabType === 'troubleshooting' ? 'block' : 'none';
      document.getElementById('kefirBenefits').style.display = tabType === 'benefits' ? 'block' : 'none';
    });
  });
}

function renderKefirProcess() {
  const container = document.getElementById('kefirSteps');
  if (!container) return;
  
  container.innerHTML = `
    <div class="kefir-ingredients">
      <h4>Ingredientes:</h4>
      <ul>
        ${appData.waterKefir.ingredients.map(ing => `<li>${ing}</li>`).join('')}
      </ul>
    </div>
    <div class="kefir-equipment">
      <h4>Equipamento:</h4>
      <ul>
        ${appData.waterKefir.equipment.map(eq => `<li>${eq}</li>`).join('')}
      </ul>
    </div>
    <div class="kefir-process">
      <h4>Processo:</h4>
      <ol>
        ${appData.waterKefir.process.map(step => `<li>${step}</li>`).join('')}
      </ol>
    </div>
    <div class="fermentation-signs">
      <h4>Sinais de Fermentação Correta:</h4>
      <ul>
        ${appData.waterKefir.fermentationSigns.correct.map(sign => `<li>${sign}</li>`).join('')}
      </ul>
    </div>
  `;
}

function setupKefirTimer() {
  const startBtn = document.getElementById('startKefirTimer');
  if (startBtn) {
    startBtn.addEventListener('click', startKefirFermentation);
  }
}

function startKefirFermentation() {
  const startTime = new Date();
  const endTime = new Date(startTime.getTime() + 24 * 60 * 60 * 1000); // 24 hours
  
  appState.waterKefir.batches.push({
    startTime: startTime.toISOString(),
    expectedEnd: endTime.toISOString(),
    status: 'fermenting'
  });
  
  alert(`Fermentação iniciada! Tempo estimado: 24-48h\nInício: ${startTime.toLocaleString('pt-PT')}`);
  
  updateKefirTimer();
}

function updateKefirTimer() {
  const timerDisplay = document.getElementById('kefirTimerDisplay');
  if (!timerDisplay) return;
  
  const activeBatch = appState.waterKefir.batches.find(b => b.status === 'fermenting');
  if (!activeBatch) {
    timerDisplay.textContent = '00:00';
    return;
  }
  
  const startTime = new Date(activeBatch.startTime);
  const now = new Date();
  const elapsed = Math.floor((now - startTime) / 1000);
  
  const hours = Math.floor(elapsed / 3600);
  const minutes = Math.floor((elapsed % 3600) / 60);
  
  timerDisplay.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  
  if (hours >= 24) {
    timerDisplay.style.color = 'var(--color-warning)';
  }
  if (hours >= 48) {
    timerDisplay.style.color = 'var(--color-error)';
  }
}

// Update kefir timer every minute
setInterval(updateKefirTimer, 60000);

// Enhanced Protocol Functions
function setupProtocols() {
  setupProtocolTabs();
  renderProtocols();
  setupProtocolActions();
  setup90DayProtocol();
  setupConstitutionAssessment();
}

function setup90DayProtocol() {
  const phaseSelector = document.getElementById('phaseSelector');
  const weekSelector = document.getElementById('weekSelector');
  const start90Btn = document.getElementById('start90Protocol');
  
  if (phaseSelector) {
    phaseSelector.addEventListener('change', update90DayView);
  }
  
  if (weekSelector) {
    weekSelector.addEventListener('change', update90DayView);
  }
  
  if (start90Btn) {
    start90Btn.addEventListener('click', () => start90DayProtocol());
  }
  
  update90DayView();
}

function update90DayView() {
  const phaseSelector = document.getElementById('phaseSelector');
  const weekSelector = document.getElementById('weekSelector');
  const detailsContainer = document.getElementById('phaseDetails');
  
  if (!phaseSelector || !weekSelector || !detailsContainer) return;
  
  const selectedPhase = phaseSelector.value;
  const protocol = appData.protocols90Days[selectedPhase];
  
  if (!protocol) return;
  
  // Update week selector based on phase
  weekSelector.innerHTML = '';
  if (protocol.weeks) {
    Object.entries(protocol.weeks).forEach(([weekKey, week]) => {
      const option = document.createElement('option');
      option.value = weekKey;
      option.textContent = `${week.name} (${week.days})`;
      weekSelector.appendChild(option);
    });
  }
  
  // Update details
  const selectedWeek = weekSelector.value;
  const weekData = protocol.weeks && protocol.weeks[selectedWeek];
  
  let detailsHTML = `
    <div class="phase-overview">
      <h4>${protocol.name}</h4>
      <p><strong>Duração:</strong> ${protocol.duration}</p>
      <div class="objectives">
        <h5>Objetivos:</h5>
        <ul>
          ${protocol.objectives.map(obj => `<li>${obj}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
  
  if (weekData) {
    detailsHTML += `
      <div class="week-details">
        <h4>${weekData.name} - ${weekData.focus}</h4>
        ${weekData.eliminate ? `
          <div class="eliminate">
            <h5 class="text-error">Eliminar:</h5>
            <ul>
              ${weekData.eliminate.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${weekData.reduce ? `
          <div class="reduce">
            <h5 class="text-warning">Reduzir:</h5>
            <ul>
              ${weekData.reduce.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${weekData.increase ? `
          <div class="increase">
            <h5 class="text-success">Aumentar:</h5>
            <ul>
              ${weekData.increase.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${weekData.add ? `
          <div class="add">
            <h5 class="text-primary">Adicionar:</h5>
            <ul>
              ${weekData.add.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${weekData.additions ? `
          <div class="additions">
            <h5>Adições Desta Semana:</h5>
            <ul>
              ${weekData.additions.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${weekData.activities ? `
          <div class="activities">
            <h5>Atividades:</h5>
            <ul>
              ${weekData.activities.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </div>
    `;
  }
  
  detailsContainer.innerHTML = detailsHTML;
}

function start90DayProtocol() {
  if (confirm('Deseja iniciar o Protocolo Completo de 90 Dias? Este é um compromisso sério de transformação.')) {
    appState.protocol90Days = {
      currentPhase: 'phase1',
      currentWeek: 'week1',
      startDate: new Date().toISOString(),
      completedTasks: []
    };
    
    appState.currentProtocol = 'protocol_90_days';
    appState.userProgress.currentProtocol = 'Protocolo 90 Dias';
    
    updateDashboardStats();
    alert('Protocolo 90 Dias iniciado! Acompanhe o seu progresso diariamente.');
  }
}

function setupConstitutionAssessment() {
  const questionsContainer = document.getElementById('constitutionQuestions');
  const constitutionForm = document.getElementById('constitutionQuiz');
  const cardsContainer = document.getElementById('constitutionCards');
  
  if (questionsContainer) {
    renderConstitutionQuestions();
  }
  
  if (constitutionForm) {
    constitutionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      processConstitutionAssessment();
    });
  }
  
  if (cardsContainer) {
    renderConstitutionCards();
  }
}

function renderConstitutionQuestions() {
  const questionsContainer = document.getElementById('constitutionQuestions');
  
  const questions = [
    {
      question: "Qual a sua estrutura corporal predominante?",
      options: [
        {text: "Magro, dificuldade ganhar peso", type: "vata"},
        {text: "Médio, musculado", type: "pitta"},
        {text: "Mais pesado, fácil ganhar peso", type: "kapha"}
      ]
    },
    {
      question: "Como é a sua digestão habitualmente?",
      options: [
        {text: "Irregular, às vezes boa às vezes má", type: "vata"},
        {text: "Forte, como muito e digiro bem", type: "pitta"},
        {text: "Lenta, sinto-me pesado após comer", type: "kapha"}
      ]
    },
    {
      question: "Como é o seu temperamento?",
      options: [
        {text: "Ansioso, nervoso, mente ativa", type: "vata"},
        {text: "Intenso, irritável, competitivo", type: "pitta"},
        {text: "Calmo, letárgico, estável", type: "kapha"}
      ]
    },
    {
      question: "Como reage ao frio?",
      options: [
        {text: "Sinto muito frio, preciso agasalhar-me", type: "vata"},
        {text: "Não me incomoda muito", type: "pitta"},
        {text: "Gosto do frio, sinto-me bem", type: "kapha"}
      ]
    },
    {
      question: "Qual o seu padrão de sono?",
      options: [
        {text: "Irregular, acordo facilmente", type: "vata"},
        {text: "Médio, 6-7 horas suficientes", type: "pitta"},
        {text: "Durmo muito, difícil acordar", type: "kapha"}
      ]
    }
  ];
  
  questionsContainer.innerHTML = questions.map((q, index) => `
    <div class="constitution-question">
      <h5>${q.question}</h5>
      <div class="question-options">
        ${q.options.map((option, optIndex) => `
          <label class="option-label">
            <input type="radio" name="question_${index}" value="${option.type}">
            ${option.text}
          </label>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function processConstitutionAssessment() {
  const formData = new FormData(document.getElementById('constitutionQuiz'));
  const answers = [];
  
  for (let [key, value] of formData.entries()) {
    if (key.startsWith('question_')) {
      answers.push(value);
    }
  }
  
  if (answers.length < 5) {
    alert('Por favor, responda a todas as perguntas.');
    return;
  }
  
  // Count answers for each type
  const counts = {vata: 0, pitta: 0, kapha: 0};
  answers.forEach(answer => counts[answer]++);
  
  // Determine dominant type
  const dominantType = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
  const constitution = appData.constitutionTypes[dominantType];
  
  // Save to state
  appState.spiritual.constitutionType = dominantType;
  
  // Show result
  const resultDiv = document.getElementById('constitutionResult');
  resultDiv.innerHTML = `
    <div class="constitution-result">
      <h4>Seu Tipo Constitucional: ${constitution.name}</h4>
      <div class="constitution-details">
        <div class="characteristics">
          <h5>Características:</h5>
          <ul>
            ${constitution.characteristics.map(char => `<li>${char}</li>`).join('')}
          </ul>
        </div>
        <div class="emphasis">
          <h5 class="text-success">Ênfase no seu protocolo:</h5>
          <ul>
            ${constitution.emphasis.map(emp => `<li>${emp}</li>`).join('')}
          </ul>
        </div>
        <div class="avoid">
          <h5 class="text-error">Evitar:</h5>
          <ul>
            ${constitution.avoid.map(av => `<li>${av}</li>`).join('')}
          </ul>
        </div>
        <div class="protocol-adjustments">
          <h5>Ajustes no Protocolo:</h5>
          <ul>
            ${constitution.protocolAdjustments.map(adj => `<li>${adj}</li>`).join('')}
          </ul>
        </div>
        <div class="recommended-practices">
          <h5>Práticas Recomendadas:</h5>
          <ul>
            ${constitution.recommendedPractices.map(prac => `<li>${prac}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
  
  resultDiv.style.display = 'block';
}

function renderConstitutionCards() {
  const container = document.getElementById('constitutionCards');
  if (!container) return;
  
  container.innerHTML = Object.entries(appData.constitutionTypes).map(([key, constitution]) => `
    <div class="card constitution-card">
      <div class="card__body">
        <h4>${constitution.name}</h4>
        <div class="constitution-summary">
          <p><strong>Características:</strong> ${constitution.characteristics.slice(0, 3).join(', ')}</p>
          <p><strong>Ênfase:</strong> ${constitution.emphasis.slice(0, 2).join(', ')}</p>
        </div>
        <button class="btn btn--secondary" onclick="showConstitutionDetails('${key}')">Ver Detalhes</button>
      </div>
    </div>
  `).join('');
}

// Enhanced Progress Tracking
function setupProgress() {
  setupProgressTabs();
  setupDailyForm();
  setupEnergySliders();
  setupComprehensiveTracking();
  renderWeeklyStats();
  setupProgressChart();
  setupPatternRecognition();
}

function setupComprehensiveTracking() {
  const physicalContainer = document.getElementById('physicalTracking');
  const emotionalContainer = document.getElementById('emotionalTracking');
  const spiritualContainer = document.getElementById('spiritualTracking');
  const saveBtn = document.getElementById('saveComprehensiveLog');
  
  if (physicalContainer) {
    physicalContainer.innerHTML = `
      <div class="tracking-item">
        <label>Evacuações hoje:</label>
        <input type="number" name="bowelMovements" min="0" max="10" class="form-control">
      </div>
      <div class="tracking-item">
        <label>Qualidade sono (1-10):</label>
        <input type="range" name="sleepQuality" min="1" max="10" value="5" class="form-control">
        <span class="range-value">5</span>
      </div>
      <div class="tracking-item">
        <label>Nível energia (1-10):</label>
        <input type="range" name="energyLevel" min="1" max="10" value="5" class="form-control">
        <span class="range-value">5</span>
      </div>
      <div class="tracking-item">
        <label>Digestão após refeições:</label>
        <select name="digestionFeeling" class="form-control">
          <option value="light">Leve</option>
          <option value="normal">Normal</option>
          <option value="heavy">Pesada</option>
        </select>
      </div>
    `;
  }
  
  if (emotionalContainer) {
    emotionalContainer.innerHTML = `
      <div class="tracking-item">
        <label>Humor geral (1-10):</label>
        <input type="range" name="mood" min="1" max="10" value="5" class="form-control">
        <span class="range-value">5</span>
      </div>
      <div class="tracking-item">
        <label>Nível stress (1-10):</label>
        <input type="range" name="stress" min="1" max="10" value="5" class="form-control">
        <span class="range-value">5</span>
      </div>
      <div class="tracking-item">
        <label>3 palavras descrevem hoje:</label>
        <input type="text" name="moodWords" placeholder="ex: calmo, energizado, grato" class="form-control">
      </div>
      <div class="tracking-item">
        <label>Gratidão (5 itens):</label>
        <textarea name="gratitude" placeholder="Pelo que sou grato hoje..." rows="3" class="form-control"></textarea>
      </div>
    `;
  }
  
  if (spiritualContainer) {
    spiritualContainer.innerHTML = `
      <div class="tracking-item">
        <label>Meditação (minutos):</label>
        <input type="number" name="meditationMinutes" min="0" max="120" class="form-control">
      </div>
      <div class="tracking-item">
        <label>Afirmações feitas:</label>
        <select name="affirmationsDone" class="form-control">
          <option value="none">Nenhuma</option>
          <option value="morning">Manhã</option>
          <option value="evening">Noite</option>
          <option value="both">Ambas</option>
        </select>
      </div>
      <div class="tracking-item">
        <label>Conexão natureza:</label>
        <select name="natureConnection" class="form-control">
          <option value="none">Nenhuma</option>
          <option value="brief">Breve (5-15min)</option>
          <option value="moderate">Moderada (15-30min)</option>
          <option value="extended">Extensa (+30min)</option>
        </select>
      </div>
      <div class="tracking-item">
        <label>Serviço a outros:</label>
        <textarea name="service" placeholder="Como ajudei outros hoje..." rows="2" class="form-control"></textarea>
      </div>
    `;
  }
  
  // Setup range sliders
  const rangeInputs = document.querySelectorAll('#physicalTracking input[type="range"], #emotionalTracking input[type="range"]');
  rangeInputs.forEach(input => {
    input.addEventListener('input', (e) => {
      const valueSpan = e.target.parentNode.querySelector('.range-value');
      if (valueSpan) {
        valueSpan.textContent = e.target.value;
      }
    });
  });
  
  if (saveBtn) {
    saveBtn.addEventListener('click', saveComprehensiveLog);
  }
}

function saveComprehensiveLog() {
  const physicalData = {};
  const emotionalData = {};
  const spiritualData = {};
  
  // Collect physical data
  document.querySelectorAll('#physicalTracking input, #physicalTracking select').forEach(input => {
    physicalData[input.name] = input.type === 'range' || input.type === 'number' ? 
      parseInt(input.value) : input.value;
  });
  
  // Collect emotional data
  document.querySelectorAll('#emotionalTracking input, #emotionalTracking select, #emotionalTracking textarea').forEach(input => {
    emotionalData[input.name] = input.type === 'range' ? 
      parseInt(input.value) : input.value;
  });
  
  // Collect spiritual data
  document.querySelectorAll('#spiritualTracking input, #spiritualTracking select, #spiritualTracking textarea').forEach(input => {
    spiritualData[input.name] = input.type === 'number' ? 
      parseInt(input.value) : input.value;
  });
  
  const comprehensiveLog = {
    date: new Date().toISOString().split('T')[0],
    physical: physicalData,
    emotional: emotionalData,
    spiritual: spiritualData,
    timestamp: new Date().toISOString()
  };
  
  // Remove existing log for today
  appState.dailyLogs = appState.dailyLogs.filter(log => log.date !== comprehensiveLog.date);
  
  // Add new comprehensive log
  appState.dailyLogs.push(comprehensiveLog);
  
  // Update progress
  appState.userProgress.completedTasks++;
  updateDashboardStats();
  
  alert('Registo multidimensional guardado com sucesso!');
  
  // Reset forms
  document.querySelectorAll('#physicalTracking input, #physicalTracking select').forEach(input => {
    if (input.type === 'range') {
      input.value = '5';
      const valueSpan = input.parentNode.querySelector('.range-value');
      if (valueSpan) valueSpan.textContent = '5';
    } else {
      input.value = '';
    }
  });
  
  document.querySelectorAll('#emotionalTracking input, #emotionalTracking select, #emotionalTracking textarea').forEach(input => {
    if (input.type === 'range') {
      input.value = '5';
      const valueSpan = input.parentNode.querySelector('.range-value');
      if (valueSpan) valueSpan.textContent = '5';
    } else {
      input.value = '';
    }
  });
  
  document.querySelectorAll('#spiritualTracking input, #spiritualTracking select, #spiritualTracking textarea').forEach(input => {
    input.value = '';
  });
  
  // Update analytics
  updateProgressMetrics();
  updatePatternAnalysis();
}

function setupPatternRecognition() {
  updatePatternAnalysis();
  generateAIRecommendations();
}

function updateProgressMetrics() {
  const metricsContainer = document.getElementById('progressMetrics');
  if (!metricsContainer || appState.dailyLogs.length === 0) return;
  
  const recent = appState.dailyLogs.slice(-7); // Last 7 days
  
  // Calculate averages
  const avgEnergy = recent.reduce((sum, log) => {
    return sum + (log.physical?.energyLevel || log.energyMorning || 5);
  }, 0) / recent.length;
  
  const avgMood = recent.reduce((sum, log) => {
    return sum + (log.emotional?.mood || 5);
  }, 0) / recent.length;
  
  const avgBowel = recent.reduce((sum, log) => {
    return sum + (log.physical?.bowelMovements || log.bowelMovements || 1);
  }, 0) / recent.length;
  
  const meditationDays = recent.filter(log => 
    (log.spiritual?.meditationMinutes || 0) > 0
  ).length;
  
  metricsContainer.innerHTML = `
    <div class="metrics-grid">
      <div class="metric-card">
        <h4>Energia Média</h4>
        <div class="metric-value ${avgEnergy >= 7 ? 'text-success' : avgEnergy >= 5 ? 'text-warning' : 'text-error'}">
          ${avgEnergy.toFixed(1)}/10
        </div>
      </div>
      <div class="metric-card">
        <h4>Humor Médio</h4>
        <div class="metric-value ${avgMood >= 7 ? 'text-success' : avgMood >= 5 ? 'text-warning' : 'text-error'}">
          ${avgMood.toFixed(1)}/10
        </div>
      </div>
      <div class="metric-card">
        <h4>Evacuações/Dia</h4>
        <div class="metric-value ${avgBowel >= 2 ? 'text-success' : avgBowel >= 1 ? 'text-warning' : 'text-error'}">
          ${avgBowel.toFixed(1)}
        </div>
      </div>
      <div class="metric-card">
        <h4>Dias com Meditação</h4>
        <div class="metric-value ${meditationDays >= 5 ? 'text-success' : meditationDays >= 3 ? 'text-warning' : 'text-error'}">
          ${meditationDays}/7
        </div>
      </div>
    </div>
  `;
}

function updatePatternAnalysis() {
  const patternContainer = document.getElementById('patternAnalysis');
  if (!patternContainer || appState.dailyLogs.length < 7) {
    if (patternContainer) {
      patternContainer.innerHTML = '<p>Dados insuficientes para análise de padrões. Continue a registar durante pelo menos 7 dias.</p>';
    }
    return;
  }
  
  const recent = appState.dailyLogs.slice(-14);
  const patterns = [];
  
  // Energy pattern analysis
  const energyTrend = analyzeTrend(recent.map(log => log.physical?.energyLevel || log.energyMorning || 5));
  if (energyTrend.direction !== 'stable') {
    patterns.push(`Níveis de energia estão ${energyTrend.direction === 'increasing' ? 'melhorando' : 'diminuindo'} (${energyTrend.change > 0 ? '+' : ''}${energyTrend.change.toFixed(1)} pontos)`);
  }
  
  // Bowel movement patterns
  const bowelData = recent.map(log => log.physical?.bowelMovements || log.bowelMovements || 1);
  const avgBowel = bowelData.reduce((a, b) => a + b, 0) / bowelData.length;
  if (avgBowel < 1.5) {
    patterns.push('Evacuações abaixo do ideal - considere aumentar fibras e água');
  } else if (avgBowel > 3.5) {
    patterns.push('Evacuações muito frequentes - verifique alimentação');
  }
  
  // Sleep quality correlation
  const sleepData = recent.filter(log => log.physical?.sleepQuality).map(log => log.physical.sleepQuality);
  const energyData = recent.filter(log => log.physical?.energyLevel).map(log => log.physical.energyLevel);
  
  if (sleepData.length >= 5 && energyData.length >= 5) {
    const correlation = calculateCorrelation(sleepData, energyData);
    if (correlation > 0.5) {
      patterns.push('Forte correlação entre qualidade do sono e energia - priorize o sono!');
    }
  }
  
  // Meditation consistency
  const meditationDays = recent.filter(log => (log.spiritual?.meditationMinutes || 0) > 0).length;
  if (meditationDays >= 10) {
    patterns.push('Excelente consistência na meditação - continue assim!');
  } else if (meditationDays < 5) {
    patterns.push('Meditação irregular - tente estabelecer rotina diária');
  }
  
  patternContainer.innerHTML = patterns.length > 0 ? `
    <ul>
      ${patterns.map(pattern => `<li>${pattern}</li>`).join('')}
    </ul>
  ` : '<p>Nenhum padrão significativo identificado ainda. Continue o registo.</p>';
}

function analyzeTrend(data) {
  if (data.length < 2) return {direction: 'stable', change: 0};
  
  const firstHalf = data.slice(0, Math.floor(data.length / 2));
  const secondHalf = data.slice(Math.floor(data.length / 2));
  
  const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
  
  const change = secondAvg - firstAvg;
  
  return {
    direction: Math.abs(change) < 0.5 ? 'stable' : change > 0 ? 'increasing' : 'decreasing',
    change: change
  };
}

function calculateCorrelation(x, y) {
  if (x.length !== y.length || x.length === 0) return 0;
  
  const n = x.length;
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
  const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);
  const sumY2 = y.reduce((sum, yi) => sum + yi * yi, 0);
  
  const numerator = n * sumXY - sumX * sumY;
  const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
  
  return denominator === 0 ? 0 : numerator / denominator;
}

function generateAIRecommendations() {
  const recommendationsContainer = document.getElementById('aiRecommendations');
  if (!recommendationsContainer || appState.dailyLogs.length < 3) {
    if (recommendationsContainer) {
      recommendationsContainer.innerHTML = '<p>Continue a registar dados para receber recomendações personalizadas.</p>';
    }
    return;
  }
  
  const recommendations = [];
  const recent = appState.dailyLogs.slice(-7);
  
  // Energy-based recommendations
  const avgEnergy = recent.reduce((sum, log) => sum + (log.physical?.energyLevel || log.energyMorning || 5), 0) / recent.length;
  
  if (avgEnergy < 5) {
    recommendations.push({
      priority: 'high',
      text: 'Energia baixa detectada. Considere: mais horas de sono, teste da beterraba, suplementos de magnésio.',
      action: 'Fazer teste beterraba hoje'
    });
  }
  
  // Bowel movement recommendations
  const avgBowel = recent.reduce((sum, log) => sum + (log.physical?.bowelMovements || log.bowelMovements || 1), 0) / recent.length;
  
  if (avgBowel < 1.5) {
    recommendations.push({
      priority: 'high',
      text: 'Poucas evacuações por dia. Aumente: fibras, água (3L/dia), movimento físico.',
      action: 'Iniciar protocolo prisão de ventre'
    });
  }
  
  // Mood recommendations
  const moodData = recent.filter(log => log.emotional?.mood).map(log => log.emotional.mood);
  if (moodData.length >= 5) {
    const avgMood = moodData.reduce((a, b) => a + b, 0) / moodData.length;
    if (avgMood < 5) {
      recommendations.push({
        priority: 'medium',
        text: 'Humor abaixo da média. Experimente: mais tempo na natureza, práticas de gratidão, exercício.',
        action: 'Iniciar práticas espirituais'
      });
    }
  }
  
  // Constitution-based recommendations
  if (appState.spiritual.constitutionType) {
    const constitution = appData.constitutionTypes[appState.spiritual.constitutionType];
    recommendations.push({
      priority: 'medium',
      text: `Como ${constitution.name}, foque em: ${constitution.emphasis.slice(0, 2).join(', ')}.`,
      action: 'Revisar protocolo constitucional'
    });
  }
  
  // Protocol progress recommendations
  if (appState.currentProtocol) {
    const daysSinceStart = appState.startDate ? 
      Math.floor((new Date() - new Date(appState.startDate)) / (1000 * 60 * 60 * 24)) : 0;
    
    if (daysSinceStart > 7 && avgEnergy > 6 && avgBowel >= 2) {
      recommendations.push({
        priority: 'low',
        text: 'Excelente progresso! Está no bom caminho para a transformação completa.',
        action: 'Manter protocolos atuais'
      });
    }
  }
  
  // Default recommendation if no specific issues
  if (recommendations.length === 0) {
    recommendations.push({
      priority: 'low',
      text: 'Progresso estável. Continue com os registos diários e protocolos atuais.',
      action: 'Manter consistência'
    });
  }
  
  recommendationsContainer.innerHTML = recommendations.map(rec => `
    <div class="recommendation priority-${rec.priority}">
      <div class="recommendation-text">${rec.text}</div>
      <div class="recommendation-action">
        <strong>Ação sugerida:</strong> ${rec.action}
      </div>
    </div>
  `).join('');
}

// Global functions
window.showConstitutionDetails = function(constitutionKey) {
  const constitution = appData.constitutionTypes[constitutionKey];
  if (!constitution) return;
  
  const modalContent = `
    <h3>${constitution.name}</h3>
    <div class="constitution-full-details">
      <div class="detail-section">
        <h4>Características:</h4>
        <ul>${constitution.characteristics.map(char => `<li>${char}</li>`).join('')}</ul>
      </div>
      <div class="detail-section">
        <h4 class="text-success">Ênfase:</h4>
        <ul>${constitution.emphasis.map(emp => `<li>${emp}</li>`).join('')}</ul>
      </div>
      <div class="detail-section">
        <h4 class="text-error">Evitar:</h4>
        <ul>${constitution.avoid.map(av => `<li>${av}</li>`).join('')}</ul>
      </div>
      <div class="detail-section">
        <h4>Ajustes no Protocolo:</h4>
        <ul>${constitution.protocolAdjustments.map(adj => `<li>${adj}</li>`).join('')}</ul>
      </div>
      <div class="detail-section">
        <h4>Práticas Recomendadas:</h4>
        <ul>${constitution.recommendedPractices.map(prac => `<li>${prac}</li>`).join('')}</ul>
      </div>
    </div>
  `;
  
  showModal(modalContent);
};

// Auto-save state periodically
setInterval(saveAppState, 30000); // Save every 30 seconds