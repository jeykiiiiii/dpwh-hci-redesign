const agencies = [
  {
    "id": 0,
    "name": "Official Gazette",
    "url": "http://www.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 1,
    "name": "Office of the President",
    "url": "http://op-proper.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 2,
    "name": "Office of the Vice President",
    "url": "http://www.ovp.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 3,
    "name": "Supreme Court",
    "url": "http://sc.judiciary.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 4,
    "name": "Senate of the Philippines",
    "url": "http://www.senate.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 5,
    "name": "Philippine House of Representatives",
    "url": "http://www.congress.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 16,
    "name": "Department of Foreign Affairs (DFA)",
    "url": "http://www.dfa.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 17,
    "name": "Department of Justice (DOJ)",
    "url": "http://www.doj.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 19,
    "name": "Department of Interior and Local Government (DILG)",
    "url": "http://www.dilg.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 30,
    "name": "Civil Service Commission (CSC)",
    "url": "http://www.csc.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 32,
    "name": "Commission on Audit (COA)",
    "url": "http://www.coa.gov.ph/",
    "category": 0,
    "aliases": ""
  },
  {
    "id": 8,
    "name": "Department of Budget and Management (DBM)",
    "url": "http://www.dbm.gov.ph/",
    "category": 1,
    "aliases": ""
  },
  {
    "id": 9,
    "name": "Department of Economy, Planning and Development (DEPDev)",
    "url": "https://depdev.gov.ph/",
    "category": 1,
    "aliases": ""
  },
  {
    "id": 13,
    "name": "Department of Finance (DOF)",
    "url": "http://www.dof.gov.ph/",
    "category": 1,
    "aliases": ""
  },
  {
    "id": 14,
    "name": "Bureau of Internal Revenue (BIR)",
    "url": "http://www.bir.gov.ph/",
    "category": 1,
    "aliases": ""
  },
  {
    "id": 15,
    "name": "Bureau of Customs (BOC)",
    "url": "http://www.customs.gov.ph/",
    "category": 1,
    "aliases": ""
  },
  {
    "id": 25,
    "name": "Department of Trade and Industry (DTI)",
    "url": "http://www.dti.gov.ph/",
    "category": 1,
    "aliases": ""
  },
  {
    "id": 29,
    "name": "Bangko Sentral ng Pilipinas (BSP)",
    "url": "http://www.bsp.gov.ph/",
    "category": 1,
    "aliases": ""
  },
  {
    "id": 37,
    "name": "Philippine Government Electronic Procurement System (PhilGEPS)",
    "url": "https://notices.philgeps.gov.ph/",
    "category": 1,
    "aliases": ""
  },
  {
    "id": 38,
    "name": "Land Bank of the Philippines",
    "url": "http://www.landbank.com/",
    "category": 1,
    "aliases": ""
  },
  {
    "id": 10,
    "name": "Department of Education of the Philippines (DepEd)",
    "url": "http://www.deped.gov.ph/",
    "category": 2,
    "aliases": ""
  },
  {
    "id": 18,
    "name": "Department of Health (DOH)",
    "url": "https://www.doh.gov.ph/",
    "category": 2,
    "aliases": ""
  },
  {
    "id": 20,
    "name": "Department of Labor and Employment (DOLE)",
    "url": "http://www.dole.gov.ph/",
    "category": 2,
    "aliases": ""
  },
  {
    "id": 23,
    "name": "Department of Social Welfare and Development (DSWD)",
    "url": "http://www.dswd.gov.ph/",
    "category": 2,
    "aliases": ""
  },
  {
    "id": 31,
    "name": "Social Security System (SSS)",
    "url": "http://www.sss.gov.ph/",
    "category": 2,
    "aliases": ""
  },
  {
    "id": 33,
    "name": "Philippine Statistics Authority (PSA)",
    "url": "https://psa.gov.ph/",
    "category": 2,
    "aliases": "NSO National Statistics Office"
  },
  {
    "id": 36,
    "name": "Government Service Insurance System (GSIS)",
    "url": "http://www.gsis.gov.ph/",
    "category": 2,
    "aliases": ""
  },
  {
    "id": 6,
    "name": "Department of Agrarian Reform (DAR)",
    "url": "http://www.dar.gov.ph/",
    "category": 3,
    "aliases": ""
  },
  {
    "id": 7,
    "name": "Department of Agriculture (DA)",
    "url": "http://www.da.gov.ph/",
    "category": 3,
    "aliases": ""
  },
  {
    "id": 11,
    "name": "Department of Energy (DOE)",
    "url": "http://www.doe.gov.ph/",
    "category": 3,
    "aliases": ""
  },
  {
    "id": 12,
    "name": "Department of Environment and Natural Resources (DENR)",
    "url": "http://www.denr.gov.ph/",
    "category": 3,
    "aliases": ""
  },
  {
    "id": 21,
    "name": "Department of Science and Technology (DOST)",
    "url": "http://www.dost.gov.ph/",
    "category": 3,
    "aliases": ""
  },
  {
    "id": 28,
    "name": "PAGASA",
    "url": "https://www.pagasa.dost.gov.ph/",
    "category": 3,
    "aliases": "PAG-ASA Philippine Atmospheric Geophysical and Astronomical Services Administration"
  },
  {
    "id": 34,
    "name": "National Mapping and Resource Information Authority (NAMRIA)",
    "url": "http://www.namria.gov.ph/",
    "category": 3,
    "aliases": ""
  },
  {
    "id": 35,
    "name": "Philippine Institute of Volcanology and Seismology (PHIVOLCS)",
    "url": "http://www.phivolcs.dost.gov.ph/",
    "category": 3,
    "aliases": ""
  },
  {
    "id": 22,
    "name": "Department of Tourism (DOT)",
    "url": "http://www.tourism.gov.ph/",
    "category": 4,
    "aliases": ""
  },
  {
    "id": 26,
    "name": "Department of Transportation (DOTr)",
    "url": "https://dotr.gov.ph/",
    "category": 4,
    "aliases": ""
  },
  {
    "id": 27,
    "name": "Metropolitan Manila Development Authority (MMDA)",
    "url": "http://www.mmda.gov.ph/",
    "category": 4,
    "aliases": ""
  }
];
