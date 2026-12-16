(function(root){
  root.MSIM_CAMPAIGN_CATALOG = [
  {
    "id": "quant_to_academia",
    "title": "Quant-to-Academia",
    "description": "从量化训练出发，建立研究证据，进入 Finance Predoc 或后续博士申请。",
    "stages": [
      {
        "id": "quant_foundation",
        "title": "Build the Quant Foundation",
        "description": "完成数量与金融基础训练。",
        "logic": "all",
        "conditions": [
          {
            "metric": "quantFoundation",
            "target": 1
          }
        ]
      },
      {
        "id": "research_evidence",
        "title": "Get Research Evidence",
        "description": "通过RA或Independent Study形成真实研究经历。",
        "logic": "any",
        "conditions": [
          {
            "metric": "raAppointments",
            "target": 1
          },
          {
            "metric": "outputs",
            "target": 1
          }
        ]
      },
      {
        "id": "predoc_offer",
        "title": "Enter a Finance Predoc",
        "description": "获得Finance Predoc Offer。",
        "logic": "all",
        "conditions": [
          {
            "metric": "financePredocOffer",
            "target": 1
          }
        ]
      },
      {
        "id": "phd_next",
        "title": "Keep the Doctoral Door Open",
        "description": "提交Finance PhD申请，或获得PhD Offer。",
        "logic": "any",
        "conditions": [
          {
            "metric": "financePhdApplication",
            "target": 1
          },
          {
            "metric": "phdOffers",
            "target": 1
          }
        ]
      }
    ]
  },
  {
    "id": "engineer_to_finance",
    "title": "Engineer-to-Finance Research",
    "description": "通过桥接课程、研究项目和岗位经历跨入金融研究。",
    "stages": [
      {
        "id": "bridge",
        "title": "Build a Finance Bridge",
        "description": "完成金融、经济学或计量桥接课程。",
        "logic": "all",
        "conditions": [
          {
            "metric": "financeBridge",
            "target": 1
          }
        ]
      },
      {
        "id": "finance_research",
        "title": "Join a Research Project",
        "description": "接受Finance RA或完成研究项目。",
        "logic": "any",
        "conditions": [
          {
            "metric": "mengFinanceRA",
            "target": 1
          },
          {
            "metric": "outputs",
            "target": 1
          }
        ]
      },
      {
        "id": "predoc",
        "title": "Apply Beyond Your Degree Label",
        "description": "提交或获得Finance Predoc机会。",
        "logic": "any",
        "conditions": [
          {
            "metric": "financePredocApplications",
            "target": 1
          },
          {
            "metric": "financePredocOffer",
            "target": 1
          }
        ]
      }
    ]
  },
  {
    "id": "economics_research",
    "title": "Economics Research Track",
    "description": "从经济学课程走向研究助理、论文和博士申请。",
    "stages": [
      {
        "id": "methods",
        "title": "Methods Foundation",
        "description": "完成至少两门经济学或计量课程。",
        "logic": "all",
        "conditions": [
          {
            "metric": "economicsCourses",
            "target": 2
          }
        ]
      },
      {
        "id": "research",
        "title": "Research Experience",
        "description": "获得RA聘用或完成研究成果。",
        "logic": "any",
        "conditions": [
          {
            "metric": "raAppointments",
            "target": 1
          },
          {
            "metric": "outputs",
            "target": 1
          }
        ]
      },
      {
        "id": "application",
        "title": "Doctoral Applications",
        "description": "提交Predoc或PhD申请。",
        "logic": "any",
        "conditions": [
          {
            "metric": "predocApplications",
            "target": 1
          },
          {
            "metric": "phdApplications",
            "target": 1
          }
        ]
      }
    ]
  },
  {
    "id": "management_research",
    "title": "Management Research Track",
    "description": "从管理类硕士进入组织、战略、营销等研究。",
    "stages": [
      {
        "id": "faculty",
        "title": "Find Your Faculty Fit",
        "description": "阅读论文并联系两位教授。",
        "logic": "all",
        "conditions": [
          {
            "metric": "paperReads",
            "target": 1
          },
          {
            "metric": "uniqueContacts",
            "target": 2
          }
        ]
      },
      {
        "id": "project",
        "title": "Build a Research Artifact",
        "description": "建立Independent Study或完成研究成果。",
        "logic": "any",
        "conditions": [
          {
            "metric": "projectsStarted",
            "target": 1
          },
          {
            "metric": "outputs",
            "target": 1
          }
        ]
      },
      {
        "id": "next",
        "title": "Choose the Next Step",
        "description": "提交Management PhD或相关研究岗位申请。",
        "logic": "any",
        "conditions": [
          {
            "metric": "managementPhdApplications",
            "target": 1
          },
          {
            "metric": "predocApplications",
            "target": 1
          }
        ]
      }
    ]
  },
  {
    "id": "industry_launch",
    "title": "Industry Launch",
    "description": "将课程、项目和人脉转化为行业机会。",
    "stages": [
      {
        "id": "portfolio",
        "title": "Build a Portfolio",
        "description": "完成课程或项目成果。",
        "logic": "any",
        "conditions": [
          {
            "metric": "outputs",
            "target": 1
          },
          {
            "metric": "coursesCompleted",
            "target": 3
          }
        ]
      },
      {
        "id": "network",
        "title": "Build Your Network",
        "description": "Networking达到50。",
        "logic": "all",
        "conditions": [
          {
            "metric": "network",
            "target": 50
          }
        ]
      },
      {
        "id": "offer",
        "title": "Reach an Offer",
        "description": "获得行业岗位Offer。",
        "logic": "all",
        "conditions": [
          {
            "metric": "industryOffers",
            "target": 1
          }
        ]
      }
    ]
  },
  {
    "id": "balanced_graduate",
    "title": "Balanced Graduate",
    "description": "在完成学位的同时保持财务与身心状态。",
    "stages": [
      {
        "id": "academic",
        "title": "Academic Progress",
        "description": "GPA达到3.0。",
        "logic": "all",
        "conditions": [
          {
            "metric": "gpa100",
            "target": 300
          }
        ]
      },
      {
        "id": "wellbeing",
        "title": "Sustainable Life",
        "description": "压力不高于45且现金为正。",
        "logic": "all",
        "conditions": [
          {
            "metric": "lowStress45",
            "target": 1
          },
          {
            "metric": "positiveCash",
            "target": 1
          }
        ]
      },
      {
        "id": "graduate",
        "title": "Complete the Degree",
        "description": "通过毕业审核。",
        "logic": "all",
        "conditions": [
          {
            "metric": "graduated",
            "target": 1
          }
        ]
      }
    ]
  },
  {
    "id": "campus_connector",
    "title": "Build Your Campus Community",
    "description": "从认识同学开始，加入社团，建立校友联系，形成一个真正的校园网络。",
    "stages": [
      {
        "id": "meet_people",
        "title": "Meet Your Cohort",
        "description": "与至少三位不同同学建立联系。",
        "logic": "all",
        "conditions": [
          {
            "metric": "peerContacts",
            "target": 3
          }
        ]
      },
      {
        "id": "find_community",
        "title": "Find Your Community",
        "description": "加入一个社团并参加两次活动。",
        "logic": "all",
        "conditions": [
          {
            "metric": "clubsJoined",
            "target": 1
          },
          {
            "metric": "clubEvents",
            "target": 2
          }
        ]
      },
      {
        "id": "alumni_connection",
        "title": "Connect Beyond Campus",
        "description": "与校友建立联系并获得引荐。",
        "logic": "all",
        "conditions": [
          {
            "metric": "alumniContacts",
            "target": 1
          },
          {
            "metric": "alumniReferrals",
            "target": 1
          }
        ]
      },
      {
        "id": "campus_network",
        "title": "A Community of Your Own",
        "description": "建立至少五段稳定关系并参加三场校园活动。",
        "logic": "all",
        "conditions": [
          {
            "metric": "friends",
            "target": 5
          },
          {
            "metric": "campusEvents",
            "target": 3
          }
        ]
      }
    ]
  }
];
})(window);
