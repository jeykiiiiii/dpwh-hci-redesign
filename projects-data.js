const regionNames = {
  NC: 'National Capital Region', CA: 'Cordillera Administrative Region', NW: 'Nationwide',
  '1': 'Region I', '2': 'Region II', '3': 'Region III', '4A': 'Region IV-A',
  '4B': 'MIMAROPA Region', '5': 'Region V', '6': 'Region VI', '7': 'Region VII',
  '8': 'Region VIII', '09': 'Region IX', '10': 'Region X', '11': 'Region XI', '13': 'Region XIII'
};
const statusNames = {Comp: 'Completed', Ong: 'Ongoing', Nys: 'Not yet started', T: 'Terminated'};

const projectRecords = [
  {
    "id": "030313H00073",
    "name": "Improvement/Road opening/Construction of Bridges, Pantabangan-Canili Bypass Road, Phase II ROAD OPENING, CONCRETE",
    "location": "Pantabangan,Nueva Ecija 1st District Engineering Office,Region III",
    "region": "3",
    "office": "Regional Office,Region III",
    "status": "Ong",
    "year": "2013",
    "progress": "79.95"
  },
  {
    "id": "030713H00114",
    "name": "Continuation/Completion of Canili Bridge III including Slope Protection Works along Pantabangan-Canili Bypass Road (Phase IV & V), K0195+583.61 - K0195+717.48, Aurora ROAD OPENING, CONCRETE",
    "location": "Districtwide-2nd Congressional District,Nueva Ecija 1st District Engineering Office,Region III",
    "region": "3",
    "office": "Regional Office,Region III",
    "status": "Comp",
    "year": "2013",
    "progress": "100"
  },
  {
    "id": "050215H00019",
    "name": "Binuangan Bridge I along Bagong Silang-Capalonga By Pass Coastal Rd (S06074LZ) CONSTRUCTION OF NEW BRIDGE",
    "location": "Districtwide-1st Congressional District,Camarines Norte District Engineering Office,Region V",
    "region": "5",
    "office": "Camarines Norte District Engineering Office,Region V",
    "status": "Ong",
    "year": "2015",
    "progress": "35"
  },
  {
    "id": "050215H00020",
    "name": "Binuangan Bridge 2 along Bagong Silang-Capalonga By Pass Coastal Rd (S06074LZ) CONSTRUCTION OF NEW BRIDGE",
    "location": "Districtwide-1st Congressional District,Camarines Norte District Engineering Office,Region V",
    "region": "5",
    "office": "Camarines Norte District Engineering Office,Region V",
    "status": "Ong",
    "year": "2015",
    "progress": "59"
  },
  {
    "id": "070214H00420",
    "name": "Widening of N. Bacalso Avenue (Cebu South Road), including RROW Acquisition, Cebu City WIDENING - PAVED",
    "location": "DistrictWide,Cebu 2nd District Engineering Office,Region VII",
    "region": "7",
    "office": "Regional Office,Region VII",
    "status": "Ong",
    "year": "2014",
    "progress": "19"
  },
  {
    "id": "070215H00119",
    "name": "Opon-Airport Rd - Chainage 000 - Chainage 654, K0036 + (-277) - K0036 + 373, excluding ROW WIDENING - PAVED",
    "location": "DistrictWide,Cebu 6th District Engineering Office,Region VII",
    "region": "7",
    "office": "Cebu 6th District Engineering Office,Region VII",
    "status": "Ong",
    "year": "2015",
    "progress": "27"
  },
  {
    "id": "070215H00151",
    "name": "Cebu North Hagnaya Wharf Rd - K0006 + (-13) - K0007 + 210 - 1032, K0007 + (-703) - K0008 + (-279.28),excluding ROW WIDENING - PAVED",
    "location": "DistrictWide,Cebu 6th District Engineering Office,Region VII",
    "region": "7",
    "office": "Cebu 6th District Engineering Office,Region VII",
    "status": "Ong",
    "year": "2015",
    "progress": "37"
  },
  {
    "id": "070315H00080",
    "name": "Buenavista Br. along Guihulngan-Baloc-Isabela Rd CONSTRUCTION OF NEW BRIDGE",
    "location": "DistrictWide,Negros Oriental 1st District Engineering Office,Region VII",
    "region": "7",
    "office": "Negros Oriental 1st District Engineering Office,Region VII",
    "status": "Ong",
    "year": "2015",
    "progress": "12"
  },
  {
    "id": "4B0215H00011",
    "name": "Tagbac-Lubang-Looc Rd - K0004+005 - K0005+675 PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Mindoro Occidental Sub-District Engineering Office,Region IV-B",
    "region": "4B",
    "office": "Mindoro Occidental District Engineering Office,Region IV-B",
    "status": "T",
    "year": "2015",
    "progress": "86"
  },
  {
    "id": "NC0214F00149",
    "name": "Improvement/Cleaning and Desilting of Don Galo Tributary, Multinational Avenue, Para\u00f1aque City DREDGING/DESILTING",
    "location": "Para\u00f1aque City I,Metro Manila 2nd District Engineering Office,NCR",
    "region": "NC",
    "office": "Metro Manila 2nd District Engineering Office,NCR",
    "status": "Ong",
    "year": "2014",
    "progress": "90"
  },
  {
    "id": "NC0214H00131",
    "name": "Local Infrastructure Program - Construction/Widening of Vehicular Bridge - Evangelista St. Barangay Bangkal, Makati City CONSTRUCTION OF NEW BRIDGE",
    "location": "DistrictWide,Metro Manila 2nd District Engineering Office,NCR",
    "region": "NC",
    "office": "Metro Manila 2nd District Engineering Office,NCR",
    "status": "Ong",
    "year": "2014",
    "progress": "18"
  },
  {
    "id": "NC0312H00015",
    "name": "Construction/Improvement of Visayas Avenue Extension including ROW, Quezon City (Tandang Sora Avenue to Republic Avenue) ROAD OPENING, CONCRETE",
    "location": "Quezon City 2nd District,Quezon City 1st District Engineering Office,NCR",
    "region": "NC",
    "office": "Regional Office,NCR",
    "status": "Ong",
    "year": "2012",
    "progress": "26.97"
  },
  {
    "id": "NC0312H00051",
    "name": "Preparatory Works/Activities on the Flyover Site for the Construction of Ortigas-Santolan Flyover RETROFITTING/REHABILITATION/STRENGTHENING",
    "location": "Quezon City 3rd District,Quezon City 2nd District Engineering Office,NCR",
    "region": "NC",
    "office": "Quezon City 2nd District Engineering Office,NCR",
    "status": "Ong",
    "year": "2012",
    "progress": "1.52"
  },
  {
    "id": "NC0313H00051",
    "name": "Construction of Visayas Avenue, Extension, Quezon City GRAVEL TO PAVED",
    "location": "Quezon City 2nd District,Quezon City 1st District Engineering Office,NCR",
    "region": "NC",
    "office": "Regional Office,NCR",
    "status": "Ong",
    "year": "2013",
    "progress": "88.89"
  },
  {
    "id": "NC0313H00118",
    "name": "Road Right-of-Way Acquisition for the Widening of Ortigas - Granada Avenue (Both Sides from B, Serrano Avenue to Granada Bridge), Brgy. Valencia, Quezon City RIGHT-OF-WAY",
    "location": "Quezon City 3rd District,Quezon City 2nd District Engineering Office,NCR",
    "region": "NC",
    "office": "Quezon City 2nd District Engineering Office,NCR",
    "status": "Ong",
    "year": "2013",
    "progress": "15"
  },
  {
    "id": "NC0314H00110",
    "name": "Construction of Visayas Avenue Extension, Quezon City ROAD OPENING, CONCRETE",
    "location": "Quezon City 1st District,Quezon City 1st District Engineering Office,NCR",
    "region": "NC",
    "office": "Quezon City 1st District Engineering Office,NCR",
    "status": "Ong",
    "year": "2014",
    "progress": "37"
  },
  {
    "id": "010214H00057",
    "name": "HLTPB Maintenance Contract, PBM-1: Manila North Road, Section 1: Aringay-Santa/Vigan City Section,K0243+000-K0389+000, La Union & Ilocos Sur PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Ilocos Sur 2nd District Engineering Office,Region I",
    "region": "1",
    "office": "PMO-J-RUPP",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "010214H00104",
    "name": "HLTPB Maintenance Contract, PBM-1: Manila North Road, Section 2: Santa/Vigan City-Laoag City Section,K0389+000-K0485+123, La Union & Ilocos Sur PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Ilocos Sur 2nd District Engineering Office,Region I",
    "region": "1",
    "office": "PMO-J-RUPP",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "010308H00115",
    "name": "Tarlac, Pangasinan, La Union Project (TPLEX) PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,La Union 1st District Engineering Office,Region I",
    "region": "1",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2008",
    "progress": "93.15"
  },
  {
    "id": "029815F00001",
    "name": "Cagayan River Basin Sub-Project, under Flood Risk Management Project (FRIMP), Civil Works Component, JICA Loan Agreement PH-P253, Cagayan CONSTRUCTION",
    "location": "DistrictWide,Inter-District,Region II",
    "region": "2",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "030114H00037",
    "name": "NBCRP(Design&Build Bridges)-BCRP I-Design&Build Bridges for Luzon - Samal Bridge RETROFITTING/REHABILITATION/STRENGTHENING",
    "location": "DistrictWide,Bataan 1st District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-FABP",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "030214H00064",
    "name": "HLTPB Maintenance Contract, PBM-2: Maharlika Highway, Section 1: Sta. Rita-Cabanatuan City Section, K0038+732-K0112+500, Bulacan & Nueva Ecija PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "Bulacan,Bulacan 1st District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-J-RUPP",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "030214H00065",
    "name": "HLTPB Maintenance Contract, PBM-2: Maharlika Highway, Section 2: Cabanatuan City-Nueva Ecija/Nueva Vizcaya, K0112+500-K0208+000, Bulacan & Nueva Ecija PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "Bulacan,Bulacan 1st District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-J-RUPP",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "030314H00080",
    "name": "NBCRP(Design&Build Bridges)-BCRP I-Design&Build Bridges for Luzon, Salvacion Bridge and Approaches RETROFITTING/REHABILITATION/STRENGTHENING",
    "location": "Districtwide-2nd Congressional District,Nueva Ecija 1st District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-FABP",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "030314H00081",
    "name": "NBCRP(Design&Build Bridges)-BCRP I-Design&Build Bridges for Luzon, Sibut Overflow Bridge and Approaches RETROFITTING/REHABILITATION/STRENGTHENING",
    "location": "Districtwide-4th Congressional District,Nueva Ecija 2nd District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-FABP",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "030315H00144",
    "name": "Central Luzon Link Expressway (CLLEX), Contract Package 4, Cabanatuan Section, K0019+700 - K0030+000 PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "Cabanatuan City,Nueva Ecija 2nd District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-RRNDP",
    "status": "Ong",
    "year": "2015",
    "progress": "88.496"
  },
  {
    "id": "030315H00145",
    "name": "Central Luzon Link Expressway (CLLEX), Contract Package 3, Aliaga Section, K0010+500 - K0019+700 PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "Aliaga,Nueva Ecija 1st District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-RRNDP",
    "status": "Ong",
    "year": "2015",
    "progress": "98.357"
  },
  {
    "id": "030414H00062",
    "name": "NBCRP(Design&Build Bridges)-BCRP I-Design&Build Bridges for Luzon, Pasac-Culcul 1 Bridge and Approaches RETROFITTING/REHABILITATION/STRENGTHENING",
    "location": "Districtwide-4th Congressional District,Pampanga 1st District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-FABP",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "030415F00060",
    "name": "Flood Control Projects in Central Luzon - Cut Off Channeling with Dike Embankment & Sheet Pile Foundation Works, Candaba, Pampanga CONSTRUCTION",
    "location": "Candaba,Pampanga 1st District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "030415F00148",
    "name": "Payment of ROW for CP 7 - Restoration of Mancatian Bridge including Access Road along Angeles-Porac Road, PHUMP, Phase II RIGHT-OF-WAY",
    "location": "Angeles City,Pampanga 3rd District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-MPE",
    "status": "Nys",
    "year": "2015",
    "progress": ""
  },
  {
    "id": "030514H00103",
    "name": "Central Luzon Link Expressway (CLLEX), Phase I, Contract Package 1: Tarlac Section, Sta. 0+000.00 - Sta. 4+100.00, Length = 4.10 kms PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "La Paz,Tarlac 2nd District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-RRNDP",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "030614H00030",
    "name": "NBCRP(Design&Build Bridges)-BCRP I-Design&Build Bridges for Luzon, Carael Bridge and Approaches",
    "location": "DistrictWide,Zambales 2nd District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-FABP",
    "status": "Ong",
    "year": "2014",
    "progress": "10.94"
  },
  {
    "id": "030714H00012",
    "name": "NBCRP(Design&Build Bridges)-BCRP I-Design&Build Bridges for Luzon, Langawan Bridge and Approaches RETROFITTING/REHABILITATION/STRENGTHENING",
    "location": "DistrictWide,Aurora District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-FABP",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "030714H00013",
    "name": "NBCRP(Design&Build Bridges)-BCRP I-Design&Build Bridges for Luzon, Sabang Bridge and Approaches RETROFITTING/REHABILITATION/STRENGTHENING",
    "location": "DistrictWide,Aurora District Engineering Office,Region III",
    "region": "3",
    "office": "PMO-FABP",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "039914H00010",
    "name": "Central Luzon Link Expressway (CLLEX), Contract Package 2, Rio Chico River Bridge Section K0004+100 - K0010+500 PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Regional Office,Region III",
    "region": "3",
    "office": "PMO-RRNDP",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "050315H00251",
    "name": "HLTPB Maintenance Contract, APC/ PBM-3: Maharlika Highway,Sipocot-Baao Road Section,K0370+700.00 to K0480+180.00, Camarines Sur, Region V PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Camarines Sur 1st District Engineering Office,Region V",
    "region": "5",
    "office": "PMO-J-RUPP",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "050415H00034",
    "name": "UI-4: Catanduanes Circumferential Rd. Imprv't. Proj., C. P. IIIc, Minaile - Pandan Road Section, K0081+750.00-K0112+604.00 w/ exceptions, Catanduanes PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Catanduanes District Engineering Office,Region V",
    "region": "5",
    "office": "PMO-J-RUPP",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "060113W00010",
    "name": "Repair/Rehabilitation of Water Supply System damaged by Typhoon Quinta to, Ibajay WD, Ibajay, Aklan CONSTRUCTION",
    "location": "Ibajay,Aklan District Engineering Office,Region VI",
    "region": "6",
    "office": "PMO-RWS",
    "status": "Nys",
    "year": "2013",
    "progress": ""
  },
  {
    "id": "060113W00011",
    "name": "Improvement of Water Supply System, Tangalan Water District, Tangalan, Aklan CONSTRUCTION",
    "location": "Tangalan,Aklan District Engineering Office,Region VI",
    "region": "6",
    "office": "PMO-RWS",
    "status": "Ong",
    "year": "2013",
    "progress": "5.92"
  },
  {
    "id": "060611H00375",
    "name": "Araneta Avenue-Magsaysay Street Flyover CONSTRUCTION OF NEW BRIDGE",
    "location": "Bacolod City,Bacolod City District Engineering Office,Region VI",
    "region": "6",
    "office": "PMO-FABP",
    "status": "Comp",
    "year": "2011",
    "progress": "100"
  },
  {
    "id": "070115H00176",
    "name": "Contract Package III - Reconstruction of Clarin Bridge, under Upgrading/Improvement (UI) Component of the Road Upgrading and Preservation Project (RUP CONSTRUCTION OF NEW BRIDGE",
    "location": "Clarin,Bohol 2nd District Engineering Office,Region VII",
    "region": "7",
    "office": "PMO-J-RUPP",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "070315H00176",
    "name": "Lot 4.2, Dumaguete North Road (La Libertad-Vallehermoso Road), Negros Oriental, Region VII PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Negros Oriental 1st District Engineering Office,Region VII",
    "region": "7",
    "office": "PMO-ADB",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "070315H00177",
    "name": "Lot 4.1, Dumaguete North Road (Manjuyod-La Libertad Road), Negros Oriental, Region VII PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Negros Oriental 1st District Engineering Office,Region VII",
    "region": "7",
    "office": "PMO-ADB",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "080415F00020",
    "name": "Construction/Improvement of Catbalogan City Drainage System, Catbalogan City, including Antiao River Control, Samar CONSTRUCTION",
    "location": "Catbalogan,Samar 2nd District Engineering Office,Region VIII",
    "region": "8",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "080612H00006",
    "name": "Colab-og-Lungib-Buenasuerte-Pasabuena-Maxville Road, Victoria GRAVEL TO PAVED",
    "location": "Victoria,Northern Samar 1st District Engineering Office,Region VIII",
    "region": "8",
    "office": "PMO-Millenium Challenge Corporation (MCC)",
    "status": "Ong",
    "year": "2012",
    "progress": "79.45"
  },
  {
    "id": "090312W00002",
    "name": "Construction of Integrated Tawi-Tawi Water Supply System, Phase I (ITWSS-I), Panglima Sugala and Bongao Water Districts, Tawi-Tawi CONSTRUCTION",
    "location": "DistrictWide,ARMM, Tawi-Tawi District Engineering Office,Region IX",
    "region": "09",
    "office": "PMO-RWS",
    "status": "Ong",
    "year": "2012",
    "progress": "92.2"
  },
  {
    "id": "090312W00004",
    "name": "Construction of Integrated Tawi-Tawi Water Supply System CONSTRUCTION",
    "location": "DistrictWide,ARMM, Tawi-Tawi District Engineering Office,Region IX",
    "region": "09",
    "office": "PMO-RWS",
    "status": "Ong",
    "year": "2012",
    "progress": "92.2"
  },
  {
    "id": "100615F00026",
    "name": "Tagoloan River Sub-Project Downstream, Stage II, under Flood Risk Management Project (FRIMP), Civil Works Component, JICA PH-P253, Misamis Oriental CONSTRUCTION",
    "location": "Tagoloan,Misamis Oriental 2nd District Engineering Office,Region X",
    "region": "10",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "109915F00001",
    "name": "Flood Risk Management Project (FRIMP) in Cagayan, Tagoloan and Imus Rivers, JICA, PH-P253 CONSTRUCTION",
    "location": "DistrictWide,Regional Office,Region X",
    "region": "10",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Nys",
    "year": "2015",
    "progress": ""
  },
  {
    "id": "110111H00048",
    "name": "Panabo Flyover CONSTRUCTION OF NEW BRIDGE",
    "location": "Panabo City,Davao del Norte District Engineering Office,Region XI",
    "region": "11",
    "office": "PMO-FABP",
    "status": "Comp",
    "year": "2011",
    "progress": "100"
  },
  {
    "id": "130215H00047",
    "name": "HLTPB, PBM-4, Surigao-Davao Road, Surigao (Lipata)- Agusan del Norte Bdry., K1113+500 to K1237+000, Surigao del Norte & Agusan del Norte PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Agusan del Sur 1st District Engineering Office,CARAGA",
    "region": "13",
    "office": "PMO-J-RUPP",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "4A0312H00336",
    "name": "ROW-Daang Hari SLEX Link Road Project under the Public-Private Partership (PPP) Scheme RIGHT-OF-WAY",
    "location": "Districtwide-1st Congressional District,Cavite District Engineering Office,Region IV-A",
    "region": "4A",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2012",
    "progress": "92"
  },
  {
    "id": "4A0313O00002",
    "name": "Payment of Acquisition of Right-of-Way (ROW) for the Flood Risk Management Project (FRIMP) for Imus River - Imus River Retarding Basin Project OTHERS",
    "location": "Imus,Cavite District Engineering Office,Region IV-A",
    "region": "4A",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Nys",
    "year": "2013",
    "progress": ""
  },
  {
    "id": "4A0315F00104",
    "name": "Imus River Basin Sub-Project, under Flood Risk Management Project (FRIMP), Civil Works Component, JICA Loan Agreement PH-P253, Cavite CONSTRUCTION",
    "location": "Imus,Cavite District Engineering Office,Region IV-A",
    "region": "4A",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "4A0405H00071",
    "name": "Construction of South Luzon Expressway Project",
    "location": "Cavinti,Laguna 1st District Engineering Office,Region IV-A",
    "region": "4A",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2010",
    "progress": "92.57"
  },
  {
    "id": "4A0410H00217",
    "name": "Buenavista Bridge, km 82+600; Calauan - Nagcarlan Road BRIDGE-TEMPORARY TO PERMANENT",
    "location": "DistrictWide,Laguna 3rd District Engineering Office,Region IV-A",
    "region": "4A",
    "office": "Bureau of Maintenance",
    "status": "Ong",
    "year": "2010",
    "progress": "91.53"
  },
  {
    "id": "4A0614F00079",
    "name": "Proposed construction of slope protection/improvement of River Control Structures at Tanay River, Tanay, Rizal CONSTRUCTION",
    "location": "Tanay,Rizal 2nd District Engineering Office,Region IV-A",
    "region": "4A",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Nys",
    "year": "2014",
    "progress": ""
  },
  {
    "id": "CA0512W00005",
    "name": "Rehabilitation/improvement of Southern Sagada Water System, Sagada, Mt. Province CONSTRUCTION",
    "location": "Sagada,Mt. Province District Engineering Office,CAR",
    "region": "CA",
    "office": "PMO-RWS",
    "status": "Ong",
    "year": "2012",
    "progress": "90"
  },
  {
    "id": "NC0114O00005",
    "name": "Construction of Harbor Link Prpject, Segment 10, Phase 2 Manila North Expressway in the Cities of Caloocan, Malabon, and Valenzuela",
    "location": "DistrictWide,North Manila District Engineering Office,NCR",
    "region": "NC",
    "office": "PMO-BOT",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "NC0208H00346",
    "name": "C-5 Northern Link Road Proj. Segment 8.1 from Mindanao Avenue to NLEX RIGHT-OF-WAY",
    "location": "Valenzuela City I,Metro Manila 3rd District Engineering Office,NCR",
    "region": "NC",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2008",
    "progress": "91.5"
  },
  {
    "id": "NC0209H00414",
    "name": "Construction/Improvement of Mindanao Avenue Extension, Segment 2C (Phases I & II), Caloocan and Valenzuela Cities including Right-of-Way Acquisition",
    "location": "DistrictWide,Metro Manila 3rd District Engineering Office,NCR",
    "region": "NC",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2012",
    "progress": "94"
  },
  {
    "id": "NC0210H00406",
    "name": "C-5 Northern Link Road Proj. Segment 9.0 from NLEX to MacArthur Highway Valenzuela City RIGHT-OF-WAY",
    "location": "Valenzuela City I,Metro Manila 3rd District Engineering Office,NCR",
    "region": "NC",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2012",
    "progress": "85"
  },
  {
    "id": "NC0210H00407",
    "name": "Const. of the South Metro Manila Skyway Stage 2 Project",
    "location": "Para\u00f1aque City I,Metro Manila 2nd District Engineering Office,NCR",
    "region": "NC",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2012",
    "progress": "93"
  },
  {
    "id": "NC0211H00488",
    "name": "C-5 Northern Link Road Proj. Segment 9.0 from NLEX to MacArthur Highway Valenzuela City RIGHT-OF-WAY",
    "location": "Valenzuela City I,Metro Manila 3rd District Engineering Office,NCR",
    "region": "NC",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2011",
    "progress": "90.04"
  },
  {
    "id": "NC0212H00492",
    "name": "Partial payment for the acquisition of Right-of-Way (ROW) for the properties affected by the development of NAIA Expressway Project RIGHT-OF-WAY",
    "location": "Mandaluyong City,Metro Manila 1st District Engineering Office,NCR",
    "region": "NC",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2012",
    "progress": "88.26"
  },
  {
    "id": "NC0214F00079",
    "name": "Pasig-Marikina River Channel Improvement Project, Phase III, Pasig-Marikina River, NCR, JICA, PH-P252, Contract Package No. 2, Lower Marikina River (N CONSTRUCTION",
    "location": "DistrictWide,Metro Manila 1st District Engineering Office,NCR",
    "region": "NC",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Comp",
    "year": "2014",
    "progress": "100"
  },
  {
    "id": "NC0214F00090",
    "name": "Payment of ROW claims of Ching Wan under SCA Case No. 2851-PSG, R.P. (DPWH) vs Ching Wan, RTC, NCJR, Branch 154, Pasig City for C-5 Ortigas Avenue Ext RIGHT-OF-WAY",
    "location": "Pasig City,Metro Manila 1st District Engineering Office,NCR",
    "region": "NC",
    "office": "PMO-URPO",
    "status": "Nys",
    "year": "2014",
    "progress": ""
  },
  {
    "id": "NC0214O00006",
    "name": "C-5 Northern Link Road Project, Segment 10, Phase II, from McArthur Highway to C-3 Caloocan City",
    "location": "Caloocan City I,Metro Manila 3rd District Engineering Office,NCR",
    "region": "NC",
    "office": "Legal Service",
    "status": "Nys",
    "year": "2014",
    "progress": ""
  },
  {
    "id": "NC0215F00213",
    "name": "Flood Control Projects based on Flood Master Plan for Metro Manila and Surrounding Areas - Upper Marikina River Improvement (Upstream of Marikina Brid CONSTRUCTION",
    "location": "Marikina City,Metro Manila 1st District Engineering Office,NCR",
    "region": "NC",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Nys",
    "year": "2015",
    "progress": ""
  },
  {
    "id": "NC0215F00215",
    "name": "Flood Control Projects based on Flood Master Plan for Metro Manila and Surrounding Areas - San Juan River Improvement CONSTRUCTION",
    "location": "San Juan,Metro Manila 1st District Engineering Office,NCR",
    "region": "NC",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "NC0215F00332",
    "name": "Flood Control Projects based on Flood Master Plan for Metro Manila& Surrounding Areas-Pasig Marikina River Channel Improvement Project, Phase V, CP 1, OTHERS",
    "location": "Marikina City,Metro Manila 1st District Engineering Office,NCR",
    "region": "NC",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "NC0215F00333",
    "name": "Payment of Acquisition of Right-of-Way (ROW) for the Flood Control Project based on Master Plan for Metro Manila and Surrounding Areas, Las Pi\u00f1as Rive RIGHT-OF-WAY",
    "location": "Las Pi\u00f1as City,Las Pi\u00f1as-Muntinlupa District Engineering Office,NCR",
    "region": "NC",
    "office": "PMO-MFCD-I, Cluster I",
    "status": "Nys",
    "year": "2015",
    "progress": ""
  },
  {
    "id": "NC0215H00061",
    "name": "Bonifacio Global City to Ortigas Center Link Road Project, Phase IIA (Lawton Ave-Bonifacio Global City Viaduct), Makati City CONSTRUCTION OF NEW BRIDGE",
    "location": "Makati City I,Metro Manila 2nd District Engineering Office,NCR",
    "region": "NC",
    "office": "PMO-URPO",
    "status": "Comp",
    "year": "2015",
    "progress": "100"
  },
  {
    "id": "NC0215H00063",
    "name": "Construction of Sen. Gil Puyat Avenue/Makati Avenue-Paseo de Roxas Underpass, Makati City 1st LD CONSTRUCTION OF NEW BRIDGE",
    "location": "Makati City I,Metro Manila 2nd District Engineering Office,NCR",
    "region": "NC",
    "office": "PMO-URPO",
    "status": "Ong",
    "year": "2015",
    "progress": "2.161"
  },
  {
    "id": "NC0215O00001",
    "name": "C-5 Northern Link Road Project, Phase II, Segments 9 & 10 from Mindanao Avenue to North Luzon Expressway, Commonwealth Avenue to North Luzon Expresswa",
    "location": "Caloocan City I,Metro Manila 3rd District Engineering Office,NCR",
    "region": "NC",
    "office": "Legal Service",
    "status": "Nys",
    "year": "2015",
    "progress": ""
  },
  {
    "id": "NC9911H00017",
    "name": "Traffic Signalization of Intersections of MM: 1) Digitalized Hardware & Software System & Upgrading of 111 On-Line Intersections, Repl. of Comptroller ROAD SAFETY DEVICES (GUARDRAILS, PAVEMENT MARKINGS, INTERESECTION IMPVT.)",
    "location": "DistrictWide,Regional Office,NCR",
    "region": "NC",
    "office": "PMO-TEAM",
    "status": "Nys",
    "year": "2011",
    "progress": ""
  },
  {
    "id": "NC9912H00006",
    "name": "DPWH-Installation of CCTV Devices ROAD FACILITIES (WAITING SHED, ETC.)",
    "location": "DistrictWide,Regional Office,NCR",
    "region": "NC",
    "office": "PMO-TEAM",
    "status": "Nys",
    "year": "2012",
    "progress": ""
  },
  {
    "id": "NC9912H00009",
    "name": "DPWH-Installation of CCTV Devices ROAD FACILITIES (WAITING SHED, ETC.)",
    "location": "DistrictWide,Regional Office,NCR",
    "region": "NC",
    "office": "PMO-TEAM",
    "status": "Nys",
    "year": "2012",
    "progress": ""
  },
  {
    "id": "NC9914H00011",
    "name": "Widening of General Luis Street, including ROW, Valenzuela, Caloocan and Quezon City WIDENING - GRAVEL",
    "location": "DistrictWide,Regional Office,NCR",
    "region": "NC",
    "office": "PMO-URPO",
    "status": "Nys",
    "year": "2014",
    "progress": ""
  },
  {
    "id": "NC9915H00007",
    "name": "ROW - NAIA Expressway Project PAVED (CONCRETE) TO PAVED (CONCRETE)",
    "location": "DistrictWide,Regional Office,NCR",
    "region": "NC",
    "office": "PMO-BOT",
    "status": "Ong",
    "year": "2015",
    "progress": "95"
  },
  {
    "id": "NW0110F00003",
    "name": "ROW of Various Projects, Nationwide OTHERS",
    "location": "NationWide Projects,Central Office,NationWide",
    "region": "NW",
    "office": "Legal Service",
    "status": "Ong",
    "year": "2010",
    "progress": "91"
  },
  {
    "id": "4A0512H00523",
    "name": "Corazon Bridge, San Antonio, Quezon CONSTRUCTION OF NEW BRIDGE",
    "location": "San Antonio,Quezon 2nd District Engineering Office,Region IV-A",
    "region": "4A",
    "office": "PMO-FABP",
    "status": "Nys",
    "year": "2012",
    "progress": ""
  }
];
