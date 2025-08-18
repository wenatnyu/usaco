const problems = [
  {
    "year": "2023-2024",
    "contests": [
      {
        "name": "US Open 2024",
        "url": "http://www.usaco.org/index.php?page=open24results",
        "divisions": {
          "platinum": [
            { "title": "Identity Theft", "link": "index.php?page=viewproblem2&cpid=1428" },
            { "title": "Splitting Haybales", "link": "index.php?page=viewproblem2&cpid=1429" },
            { "title": "Activating Robots", "link": "index.php?page=viewproblem2&cpid=1430" }
          ],
          "gold": [
            { "title": "Cowreography", "link": "index.php?page=viewproblem2&cpid=1425" },
            { "title": "Grass Segments", "link": "index.php?page=viewproblem2&cpid=1426" },
            { "title": "Smaller Averages", "link": "index.php?page=viewproblem2&cpid=1427" }
          ],
          "silver": [
            { "title": "Bessie's Interview", "link": "index.php?page=viewproblem2&cpid=1422" },
            { "title": "Painting Fence Posts", "link": "index.php?page=viewproblem2&cpid=1423" },
            { "title": "The 'Winning' Gene", "link": "index.php?page=viewproblem2&cpid=1424" }
          ],
          "bronze": [
            { "title": "Logical Moos", "link": "index.php?page=viewproblem2&cpid=1419" },
            { "title": "Walking Along a Fence", "link": "index.php?page=viewproblem2&cpid=1420" },
            { "title": "Farmer John's Favorite Permutation", "link": "index.php?page=viewproblem2&cpid=1421" }
          ]
        }
      },
      {
        "name": "February 2024",
        "url": "http://www.usaco.org/index.php?page=feb24results",
        "divisions": {
          "platinum": [
            { "title": "Lazy Cow", "link": "index.php?page=viewproblem2&cpid=1404" },
            { "title": "Minimum Sum of Maximums", "link": "index.php?page=viewproblem2&cpid=1405" },
            { "title": "Infinite Adventure", "link": "index.php?page=viewproblem2&cpid=1406" }
          ],
          "gold": [
            { "title": "Bessla Motors", "link": "index.php?page=viewproblem2&cpid=1401" },
            { "title": "Milk Exchange", "link": "index.php?page=viewproblem2&cpid=1402" },
            { "title": "Quantum Moochanics", "link": "index.php?page=viewproblem2&cpid=1403" }
          ],
          "silver": [
            { "title": "Target Practice II", "link": "index.php?page=viewproblem2&cpid=1398" },
            { "title": "Test Tubes", "link": "index.php?page=viewproblem2&cpid=1399" },
            { "title": "Moorbles", "link": "index.php?page=viewproblem2&cpid=1400" }
          ],
          "bronze": [
            { "title": "Palindrome Game", "link": "index.php?page=viewproblem2&cpid=1395" },
            { "title": "Milk Exchange", "link": "index.php?page=viewproblem2&cpid=1396" },
            { "title": "Maximizing Productivity", "link": "index.php?page=viewproblem2&cpid=1397" }
          ]
        }
      },
      {
        "name": "January 2024",
        "url": "http://www.usaco.org/index.php?page=jan24results",
        "divisions": {
          "platinum": [
            { "title": "Island Vacation", "link": "index.php?page=viewproblem2&cpid=1380" },
            { "title": "Merging Cells", "link": "index.php?page=viewproblem2&cpid=1381" },
            { "title": "Mooball Teams III", "link": "index.php?page=viewproblem2&cpid=1382" }
          ],
          "gold": [
            { "title": "Walking in Manhattan", "link": "index.php?page=viewproblem2&cpid=1377" },
            { "title": "Cowmpetency", "link": "index.php?page=viewproblem2&cpid=1378" },
            { "title": "Nap Sort", "link": "index.php?page=viewproblem2&cpid=1379" }
          ],
          "silver": [
            { "title": "Cowmpetency", "link": "index.php?page=viewproblem2&cpid=1374" },
            { "title": "Potion Farming", "link": "index.php?page=viewproblem2&cpid=1375" },
            { "title": "Cowlendar", "link": "index.php?page=viewproblem2&cpid=1376" }
          ],
          "bronze": [
            { "title": "Majority Opinion", "link": "index.php?page=viewproblem2&cpid=1371" },
            { "title": "Cannonball", "link": "index.php?page=viewproblem2&cpid=1372" },
            { "title": "Balancing Bacteria", "link": "index.php?page=viewproblem2&cpid=1373" }
          ]
        }
      },
      {
        "name": "December 2023",
        "url": "http://www.usaco.org/index.php?page=dec23results",
        "divisions": {
          "platinum": [
            { "title": "Cowntact Tracing", "link": "index.php?page=viewproblem2&cpid=1356" },
            { "title": "A Graph Problem", "link": "index.php?page=viewproblem2&cpid=1357" },
            { "title": "Train Scheduling", "link": "index.php?page=viewproblem2&cpid=1358" }
          ],
          "gold": [
            { "title": "Flight Routes", "link": "index.php?page=viewproblem2&cpid=1353" },
            { "title": "Minimum Longest Trip", "link": "index.php?page=viewproblem2&cpid=1354" },
            { "title": "Haybale Distribution", "link": "index.php?page=viewproblem2&cpid=1355" }
          ],
          "silver": [
            { "title": "Bovine Acrobatics", "link": "index.php?page=viewproblem2&cpid=1350" },
            { "title": "Cycle Correspondence", "link": "index.php?page=viewproblem2&cpid=1351" },
            { "title": "Target Practice", "link": "index.php?page=viewproblem2&cpid=1352" }
          ],
          "bronze": [
            { "title": "Candy Cane Feast", "link": "index.php?page=viewproblem2&cpid=1347" },
            { "title": "Cowntact Tracing 2", "link": "index.php?page=viewproblem2&cpid=1348" },
            { "title": "Farmer John Actually Farms", "link": "index.php?page=viewproblem2&cpid=1349" }
          ]
        }
      }
    ]
  },
  {
    "year": "2022-2023",
    "contests": [
      {
        "name": "US Open 2023",
        "url": "http://www.usaco.org/index.php?page=open23results",
        "divisions": {
          "platinum": [
            { "title": "Pareidolia", "link": "index.php?page=viewproblem2&cpid=1332" },
            { "title": "Good Bitstrings", "link": "index.php?page=viewproblem2&cpid=1333" },
            { "title": "Triples of Cows", "link": "index.php?page=viewproblem2&cpid=1334" }
          ],
          "gold": [
            { "title": "Custodial Cleanup", "link": "index.php?page=viewproblem2&cpid=1329" },
            { "title": "Pareidolia", "link": "index.php?page=viewproblem2&cpid=1330" },
            { "title": "Tree Merging", "link": "index.php?page=viewproblem2&cpid=1331" }
          ],
          "silver": [
            { "title": "Milk Sum", "link": "index.php?page=viewproblem2&cpid=1326" },
            { "title": "Field Day", "link": "index.php?page=viewproblem2&cpid=1327" },
            { "title": "Pareidolia", "link": "index.php?page=viewproblem2&cpid=1328" }
          ],
          "bronze": [
            { "title": "FEB", "link": "index.php?page=viewproblem2&cpid=1323" },
            { "title": "Moo Language", "link": "index.php?page=viewproblem2&cpid=1324" },
            { "title": "Rotate and Shift", "link": "index.php?page=viewproblem2&cpid=1325" }
          ]
        }
      },
      {
        "name": "February 2023",
        "url": "http://www.usaco.org/index.php?page=feb23results",
        "divisions": {
          "platinum": [
            { "title": "Hungry Cow", "link": "index.php?page=viewproblem2&cpid=1308" },
            { "title": "Problem Setting", "link": "index.php?page=viewproblem2&cpid=1309" },
            { "title": "Watching Cowflix", "link": "index.php?page=viewproblem2&cpid=1310" }
          ],
          "gold": [
            { "title": "Equal Sum Subarrays", "link": "index.php?page=viewproblem2&cpid=1305" },
            { "title": "Fertilizing Pastures", "link": "index.php?page=viewproblem2&cpid=1306" },
            { "title": "Piling Papers", "link": "index.php?page=viewproblem2&cpid=1307" }
          ],
          "silver": [
            { "title": "Bakery", "link": "index.php?page=viewproblem2&cpid=1302" },
            { "title": "Cow-libi", "link": "index.php?page=viewproblem2&cpid=1303" },
            { "title": "Moo Route II", "link": "index.php?page=viewproblem2&cpid=1304" }
          ],
          "bronze": [
            { "title": "Hungry Cow", "link": "index.php?page=viewproblem2&cpid=1299" },
            { "title": "Stamp Grid", "link": "index.php?page=viewproblem2&cpid=1300" },
            { "title": "Watching Mooloo", "link": "index.php?page=viewproblem2&cpid=1301" }
          ]
        }
      },
      {
        "name": "January 2023",
        "url": "http://www.usaco.org/index.php?page=jan23results",
        "divisions": {
          "platinum": [
            { "title": "Tractor Paths", "link": "index.php?page=viewproblem2&cpid=1284" },
            { "title": "Mana Collection", "link": "index.php?page=viewproblem2&cpid=1285" },
            { "title": "Subtree Activation", "link": "index.php?page=viewproblem2&cpid=1286" }
          ],
          "gold": [
            { "title": "Find and Replace", "link": "index.php?page=viewproblem2&cpid=1281" },
            { "title": "Lights Off", "link": "index.php?page=viewproblem2&cpid=1282" },
            { "title": "Moo Route", "link": "index.php?page=viewproblem2&cpid=1283" }
          ],
          "silver": [
            { "title": "Find and Replace", "link": "index.php?page=viewproblem2&cpid=1278" },
            { "title": "Following Directions", "link": "index.php?page=viewproblem2&cpid=1279" },
            { "title": "Moo Route", "link": "index.php?page=viewproblem2&cpid=1280" }
          ],
          "bronze": [
            { "title": "Leaders", "link": "index.php?page=viewproblem2&cpid=1275" },
            { "title": "Air Cownditioning II", "link": "index.php?page=viewproblem2&cpid=1276" },
            { "title": "Moo Operations", "link": "index.php?page=viewproblem2&cpid=1277" }
          ]
        }
      },
      {
        "name": "December 2022",
        "url": "http://www.usaco.org/index.php?page=dec22results",
        "divisions": {
          "platinum": [
            { "title": "Breakdown", "link": "index.php?page=viewproblem2&cpid=1260" },
            { "title": "Making Friends", "link": "index.php?page=viewproblem2&cpid=1261" },
            { "title": "Palindromes", "link": "index.php?page=viewproblem2&cpid=1262" }
          ],
          "gold": [
            { "title": "Bribing Friends", "link": "index.php?page=viewproblem2&cpid=1257" },
            { "title": "Mountains", "link": "index.php?page=viewproblem2&cpid=1258" },
            { "title": "Strongest Friendship Group", "link": "index.php?page=viewproblem2&cpid=1259" }
          ],
          "silver": [
            { "title": "Barn Tree", "link": "index.php?page=viewproblem2&cpid=1254" },
            { "title": "Circular Barn", "link": "index.php?page=viewproblem2&cpid=1255" },
            { "title": "Range Reconstruction", "link": "index.php?page=viewproblem2&cpid=1256" }
          ],
          "bronze": [
            { "title": "Cow College", "link": "index.php?page=viewproblem2&cpid=1251" },
            { "title": "Feeding the Cows", "link": "index.php?page=viewproblem2&cpid=1252" },
            { "title": "Reverse Engineering", "link": "index.php?page=viewproblem2&cpid=1253" }
          ]
        }
      }
    ]
  },
  {
    "year": "2021-2022",
    "contests": [
      {
        "name": "US Open 2022",
        "url": "http://www.usaco.org/index.php?page=open22results",
        "divisions": {
          "platinum": [
            { "title": "262144 Revisited", "link": "index.php?page=viewproblem2&cpid=1236" },
            { "title": "Hoof and Brain", "link": "index.php?page=viewproblem2&cpid=1237" },
            { "title": "Up Down Subsequence", "link": "index.php?page=viewproblem2&cpid=1238" }
          ],
          "gold": [
            { "title": "Apple Catching", "link": "index.php?page=viewproblem2&cpid=1233" },
            { "title": "Pair Programming", "link": "index.php?page=viewproblem2&cpid=1234" },
            { "title": "Balancing a Tree", "link": "index.php?page=viewproblem2&cpid=1235" }
          ],
          "silver": [
            { "title": "Visits", "link": "index.php?page=viewproblem2&cpid=1230" },
            { "title": "Subset Equality", "link": "index.php?page=viewproblem2&cpid=1231" },
            { "title": "COW Operations", "link": "index.php?page=viewproblem2&cpid=1232" }
          ],
          "bronze": [
            { "title": "Photoshoot", "link": "index.php?page=viewproblem2&cpid=1227" },
            { "title": "Counting Liars", "link": "index.php?page=viewproblem2&cpid=1228" },
            { "title": "Alchemy", "link": "index.php?page=viewproblem2&cpid=1229" }
          ]
        }
      },
      {
        "name": "February 2022",
        "url": "http://www.usaco.org/index.php?page=feb22results",
        "divisions": {
          "platinum": [
            { "title": "Paint by Rectangles", "link": "index.php?page=viewproblem2&cpid=1212" },
            { "title": "Sleeping in Class", "link": "index.php?page=viewproblem2&cpid=1213" },
            { "title": "Phone Numbers", "link": "index.php?page=viewproblem2&cpid=1214" }
          ],
          "gold": [
            { "title": "Redistributing Gifts", "link": "index.php?page=viewproblem2&cpid=1209" },
            { "title": "Cow Camp", "link": "index.php?page=viewproblem2&cpid=1210" },
            { "title": "Moo Network", "link": "index.php?page=viewproblem2&cpid=1211" }
          ],
          "silver": [
            { "title": "Redistributing Gifts", "link": "index.php?page=viewproblem2&cpid=1206" },
            { "title": "Robot Instructions", "link": "index.php?page=viewproblem2&cpid=1207" },
            { "title": "Email Filing", "link": "index.php?page=viewproblem2&cpid=1208" }
          ],
          "bronze": [
            { "title": "Sleeping in Class", "link": "index.php?page=viewproblem2&cpid=1203" },
            { "title": "Photoshoot 2", "link": "index.php?page=viewproblem2&cpid=1204" },
            { "title": "Blocks", "link": "index.php?page=viewproblem2&cpid=1205" }
          ]
        }
      },
      {
        "name": "January 2022",
        "url": "http://www.usaco.org/index.php?page=jan22results",
        "divisions": {
          "platinum": [
            { "title": "Minimizing Haybales", "link": "index.php?page=viewproblem2&cpid=1188" },
            { "title": "Counting Haybales", "link": "index.php?page=viewproblem2&cpid=1189" },
            { "title": "Multiple Choice Test", "link": "index.php?page=viewproblem2&cpid=1190" }
          ],
          "gold": [
            { "title": "Drought", "link": "index.php?page=viewproblem2&cpid=1185" },
            { "title": "Farm Updates", "link": "index.php?page=viewproblem2&cpid=1186" },
            { "title": "Tests for Haybales", "link": "index.php?page=viewproblem2&cpid=1187" }
          ],
          "silver": [
            { "title": "Searching for Soulmates", "link": "index.php?page=viewproblem2&cpid=1182" },
            { "title": "Cow Frisbee", "link": "index.php?page=viewproblem2&cpid=1183" },
            { "title": "Cereal 2", "link": "index.php?page=viewproblem2&cpid=1184" }
          ],
          "bronze": [
            { "title": "Herdle", "link": "index.php?page=viewproblem2&cpid=1179" },
            { "title": "Non-Transitive Dice", "link": "index.php?page=viewproblem2&cpid=1180" },
            { "title": "Drought", "link": "index.php?page=viewproblem2&cpid=1181" }
          ]
        }
      },
      {
        "name": "December 2021",
        "url": "http://www.usaco.org/index.php?page=dec21results",
        "divisions": {
          "platinum": [
            { "title": "Tickets", "link": "index.php?page=viewproblem2&cpid=1164" },
            { "title": "Paired Up", "link": "index.php?page=viewproblem2&cpid=1165" },
            { "title": "HILO", "link": "index.php?page=viewproblem2&cpid=1166" }
          ],
          "gold": [
            { "title": "Paired Up", "link": "index.php?page=viewproblem2&cpid=1161" },
            { "title": "HILO", "link": "index.php?page=viewproblem2&cpid=1162" },
            { "title": "Bracelet Crossings", "link": "index.php?page=viewproblem2&cpid=1163" }
          ],
          "silver": [
            { "title": "Closest Cow Wins", "link": "index.php?page=viewproblem2&cpid=1158" },
            { "title": "Connecting Two Barns", "link": "index.php?page=viewproblem2&cpid=1159" },
            { "title": "Convoluted Intervals", "link": "index.php?page=viewproblem2&cpid=1160" }
          ],
          "bronze": [
            { "title": "Lonely Photo", "link": "index.php?page=viewproblem2&cpid=1155" },
            { "title": "Air Cownditioning", "link": "index.php?page=viewproblem2&cpid=1156" },
            { "title": "Walking Home", "link": "index.php?page=viewproblem2&cpid=1157" }
          ]
        }
      }
    ]
  },
  {
    "year": "2020-2021",
    "contests": [
      {
        "name": "US Open 2021",
        "url": "http://www.usaco.org/index.php?page=open21results",
        "divisions": {
          "platinum": [
            { "title": "United Cows of Farmer John", "link": "index.php?page=viewproblem2&cpid=1140" },
            { "title": "Routing Schemes", "link": "index.php?page=viewproblem2&cpid=1141" },
            { "title": "Balanced Subsets", "link": "index.php?page=viewproblem2&cpid=1142" }
          ],
          "gold": [
            { "title": "United Cows of Farmer John", "link": "index.php?page=viewproblem2&cpid=1137" },
            { "title": "Portals", "link": "index.php?page=viewproblem2&cpid=1138" },
            { "title": "Permutation", "link": "index.php?page=viewproblem2&cpid=1139" }
          ],
          "silver": [
            { "title": "Maze Tac Toe", "link": "index.php?page=viewproblem2&cpid=1134" },
            { "title": "Do You Know Your ABCs?", "link": "index.php?page=viewproblem2&cpid=1135" },
            { "title": "Acowdemia", "link": "index.php?page=viewproblem2&cpid=1136" }
          ],
          "bronze": [
            { "title": "Acowdemia I", "link": "index.php?page=viewproblem2&cpid=1131" },
            { "title": "Acowdemia II", "link": "index.php?page=viewproblem2&cpid=1132" },
            { "title": "Acowdemia III", "link": "index.php?page=viewproblem2&cpid=1133" }
          ]
        }
      },
      {
        "name": "February 2021",
        "url": "http://www.usaco.org/index.php?page=feb21results",
        "divisions": {
          "platinum": [
            { "title": "No Time to Dry", "link": "index.php?page=viewproblem2&cpid=1116" },
            { "title": "Minimizing Edges", "link": "index.php?page=viewproblem2&cpid=1117" },
            { "title": "Counting Graphs", "link": "index.php?page=viewproblem2&cpid=1118" }
          ],
          "gold": [
            { "title": "Stone Game", "link": "index.php?page=viewproblem2&cpid=1113" },
            { "title": "Modern Art 3", "link": "index.php?page=viewproblem2&cpid=1114" },
            { "title": "Count the Cows", "link": "index.php?page=viewproblem2&cpid=1115" }
          ],
          "silver": [
            { "title": "Comfortable Cows", "link": "index.php?page=viewproblem2&cpid=1110" },
            { "title": "Year of the Cow", "link": "index.php?page=viewproblem2&cpid=1111" },
            { "title": "Just Green Enough", "link": "index.php?page=viewproblem2&cpid=1112" }
          ],
          "bronze": [
            { "title": "Year of the Cow", "link": "index.php?page=viewproblem2&cpid=1107" },
            { "title": "Comfortable Cows", "link": "index.php?page=viewproblem2&cpid=1108" },
            { "title": "Clockwise Fence", "link": "index.php?page=viewproblem2&cpid=1109" }
          ]
        }
      },
      {
        "name": "January 2021",
        "url": "http://www.usaco.org/index.php?page=jan21results",
        "divisions": {
          "platinum": [
            { "title": "Sum of Distances", "link": "index.php?page=viewproblem2&cpid=1092" },
            { "title": "Minimum Cost Paths", "link": "index.php?page=viewproblem2&cpid=1093" },
            { "title": "Paint by Letters", "link": "index.php?page=viewproblem2&cpid=1094" }
          ],
          "gold": [
            { "title": "Uddered but not Herd", "link": "index.php?page=viewproblem2&cpid=1089" },
            { "title": "Telephone", "link": "index.php?page=viewproblem2&cpid=1090" },
            { "title": "Dance Mooves", "link": "index.php?page=viewproblem2&cpid=1091" }
          ],
          "silver": [
            { "title": "Dance Mooves", "link": "index.php?page=viewproblem2&cpid=1086" },
            { "title": "No Time to Paint", "link": "index.php?page=viewproblem2&cpid=1087" },
            { "title": "Spaced Out", "link": "index.php?page=viewproblem2&cpid=1088" }
          ],
          "bronze": [
            { "title": "Uddered but not Herd", "link": "index.php?page=viewproblem2&cpid=1083" },
            { "title": "Even More Odd Photos", "link": "index.php?page=viewproblem2&cpid=1084" },
            { "title": "Just Stalling", "link": "index.php?page=viewproblem2&cpid=1085" }
          ]
        }
      },
      {
        "name": "December 2020",
        "url": "http://www.usaco.org/index.php?page=dec20results",
        "divisions": {
          "platinum": [
            { "title": "Sleeping Cows", "link": "index.php?page=viewproblem2&cpid=1068" },
            { "title": "Spaceship", "link": "index.php?page=viewproblem2&cpid=1069" },
            { "title": "Cowmistry", "link": "index.php?page=viewproblem2&cpid=1070" }
          ],
          "gold": [
            { "title": "Replication", "link": "index.php?page=viewproblem2&cpid=1065" },
            { "title": "Bovine Genetics", "link": "index.php?page=viewproblem2&cpid=1066" },
            { "title": "Square Pasture", "link": "index.php?page=viewproblem2&cpid=1067" }
          ],
          "silver": [
            { "title": "Cowntagion", "link": "index.php?page=viewproblem2&cpid=1062" },
            { "title": "Rectangular Pasture", "link": "index.php?page=viewproblem2&cpid=1063" },
            { "title": "Stuck in a Rut", "link": "index.php?page=viewproblem2&cpid=1064" }
          ],
          "bronze": [
            { "title": "Do You Know Your ABCs?", "link": "index.php?page=viewproblem2&cpid=1059" },
            { "title": "Daisy Chains", "link": "index.php?page=viewproblem2&cpid=1060" },
            { "title": "Stuck in a Rut", "link": "index.php?page=viewproblem2&cpid=1061" }
          ]
        }
      }
    ]
  },
  {
    "year": "2019-2020",
    "contests": [
      {
        "name": "US Open 2020",
        "url": "http://www.usaco.org/index.php?page=open20results",
        "divisions": {
          "platinum": [
            { "title": "Sprinklers 2: Return of the Alfalfa", "link": "index.php?page=viewproblem2&cpid=1044" },
            { "title": "Exercise", "link": "index.php?page=viewproblem2&cpid=1045" },
            { "title": "Circus", "link": "index.php?page=viewproblem2&cpid=1046" }
          ],
          "gold": [
            { "title": "Haircut", "link": "index.php?page=viewproblem2&cpid=1041" },
            { "title": "Favorite Colors", "link": "index.php?page=viewproblem2&cpid=1042" },
            { "title": "Exercise", "link": "index.php?page=viewproblem2&cpid=1043" }
          ],
          "silver": [
            { "title": "Social Distancing", "link": "index.php?page=viewproblem2&cpid=1038" },
            { "title": "Cereal", "link": "index.php?page=viewproblem2&cpid=1039" },
            { "title": "The Moo Particle", "link": "index.php?page=viewproblem2&cpid=1040" }
          ],
          "bronze": [
            { "title": "Social Distancing I", "link": "index.php?page=viewproblem2&cpid=1035" },
            { "title": "Social Distancing II", "link": "index.php?page=viewproblem2&cpid=1036" },
            { "title": "Cowntact Tracing", "link": "index.php?page=viewproblem2&cpid=1037" }
          ]
        }
      },
      {
        "name": "February 2020",
        "url": "http://www.usaco.org/index.php?page=feb20results",
        "divisions": {
          "platinum": [
            { "title": "Delegation", "link": "index.php?page=viewproblem2&cpid=1020" },
            { "title": "Equilateral Triangles", "link": "index.php?page=viewproblem2&cpid=1021" },
            { "title": "Help Yourself", "link": "index.php?page=viewproblem2&cpid=1022" }
          ],
          "gold": [
            { "title": "Timeline", "link": "index.php?page=viewproblem2&cpid=1017" },
            { "title": "Help Yourself", "link": "index.php?page=viewproblem2&cpid=1018" },
            { "title": "Delegation", "link": "index.php?page=viewproblem2&cpid=1019" }
          ],
          "silver": [
            { "title": "Swapity Swapity Swap", "link": "index.php?page=viewproblem2&cpid=1014" },
            { "title": "Triangles", "link": "index.php?page=viewproblem2&cpid=1015" },
            { "title": "Clock Tree", "link": "index.php?page=viewproblem2&cpid=1016" }
          ],
          "bronze": [
            { "title": "Triangles", "link": "index.php?page=viewproblem2&cpid=1011" },
            { "title": "Mad Scientist", "link": "index.php?page=viewproblem2&cpid=1012" },
            { "title": "Swapity Swap", "link": "index.php?page=viewproblem2&cpid=1013" }
          ]
        }
      },
      {
        "name": "January 2020",
        "url": "http://www.usaco.org/index.php?page=jan20results",
        "divisions": {
          "platinum": [
            { "title": "Cave Paintings", "link": "index.php?page=viewproblem2&cpid=996" },
            { "title": "Non-Decreasing Subsequences", "link": "index.php?page=viewproblem2&cpid=997" },
            { "title": "Falling Portals", "link": "index.php?page=viewproblem2&cpid=998" }
          ],
          "gold": [
            { "title": "Time is Mooney", "link": "index.php?page=viewproblem2&cpid=993" },
            { "title": "Farmer John Solves 3SUM", "link": "index.php?page=viewproblem2&cpid=994" },
            { "title": "Springboards", "link": "index.php?page=viewproblem2&cpid=995" }
          ],
          "silver": [
            { "title": "Berry Picking", "link": "index.php?page=viewproblem2&cpid=990" },
            { "title": "Loan Repayment", "link": "index.php?page=viewproblem2&cpid=991" },
            { "title": "Wormhole Sort", "link": "index.php?page=viewproblem2&cpid=992" }
          ],
          "bronze": [
            { "title": "Word Processor", "link": "index.php?page=viewproblem2&cpid=987" },
            { "title": "Photoshoot", "link": "index.php?page=viewproblem2&cpid=988" },
            { "title": "Race", "link": "index.php?page=viewproblem2&cpid=989" }
          ]
        }
      },
      {
        "name": "December 2019",
        "url": "http://www.usaco.org/index.php?page=dec19results",
        "divisions": {
          "platinum": [
            { "title": "Greedy Pie Eaters", "link": "index.php?page=viewproblem2&cpid=972" },
            { "title": "Bessie's Snow Cow", "link": "index.php?page=viewproblem2&cpid=973" },
            { "title": "Tree Depth", "link": "index.php?page=viewproblem2&cpid=974" }
          ],
          "gold": [
            { "title": "Milk Pumping", "link": "index.php?page=viewproblem2&cpid=969" },
            { "title": "Milk Visits", "link": "index.php?page=viewproblem2&cpid=970" },
            { "title": "Moortal Cowmbat", "link": "index.php?page=viewproblem2&cpid=971" }
          ],
          "silver": [
            { "title": "MooBuzz", "link": "index.php?page=viewproblem2&cpid=966" },
            { "title": "Meetings", "link": "index.php?page=viewproblem2&cpid=967" },
            { "title": "Milk Visits", "link": "index.php?page=viewproblem2&cpid=968" }
          ],
          "bronze": [
            { "title": "Cow Gymnastics", "link": "index.php?page=viewproblem2&cpid=963" },
            { "title": "Where Am I?", "link": "index.php?page=viewproblem2&cpid=964" },
            { "title": "Livestock Lineup", "link": "index.php?page=viewproblem2&cpid=965" }
          ]
        }
      }
    ]
  },
  {
    "year": "2018-2019",
    "contests": [
      {
        "name": "US Open 2019",
        "url": "http://www.usaco.org/index.php?page=open19results",
        "divisions": {
          "platinum": [
            { "title": "Tree Boxes", "link": "index.php?page=viewproblem2&cpid=948" },
            { "title": "Compound Escape", "link": "index.php?page=viewproblem2&cpid=949" },
            { "title": "Valleys", "link": "index.php?page=viewproblem2&cpid=950" }
          ],
          "gold": [
            { "title": "Snakes", "link": "index.php?page=viewproblem2&cpid=945" },
            { "title": "I Would Walk 500 Miles", "link": "index.php?page=viewproblem2&cpid=946" },
            { "title": "Balancing Inversions", "link": "index.php?page=viewproblem2&cpid=947" }
          ],
          "silver": [
            { "title": "Left Out", "link": "index.php?page=viewproblem2&cpid=942" },
            { "title": "Cow Steeplechase II", "link": "index.php?page=viewproblem2&cpid=943" },
            { "title": "Fence Planning", "link": "index.php?page=viewproblem2&cpid=944" }
          ],
          "bronze": [
            { "title": "Bucket Brigade", "link": "index.php?page=viewproblem2&cpid=939" },
            { "title": "Milk Factory", "link": "index.php?page=viewproblem2&cpid=940" },
            { "title": "Cow Evolution", "link": "index.php?page=viewproblem2&cpid=941" }
          ]
        }
      },
      {
        "name": "February 2019",
        "url": "http://www.usaco.org/index.php?page=feb19results",
        "divisions": {
          "platinum": [
            { "title": "Cow Dating", "link": "index.php?page=viewproblem2&cpid=924" },
            { "title": "Moorio Kart", "link": "index.php?page=viewproblem2&cpid=925" },
            { "title": "Mowing Mischief", "link": "index.php?page=viewproblem2&cpid=926" }
          ],
          "gold": [
            { "title": "Cow Land", "link": "index.php?page=viewproblem2&cpid=921" },
            { "title": "Dishwashing", "link": "index.php?page=viewproblem2&cpid=922" },
            { "title": "Painting the Barn", "link": "index.php?page=viewproblem2&cpid=923" }
          ],
          "silver": [
            { "title": "Sleepy Cow Herding", "link": "index.php?page=viewproblem2&cpid=918" },
            { "title": "Painting the Barn", "link": "index.php?page=viewproblem2&cpid=919" },
            { "title": "The Great Revegetation", "link": "index.php?page=viewproblem2&cpid=920" }
          ],
          "bronze": [
            { "title": "Sleepy Cow Herding", "link": "index.php?page=viewproblem2&cpid=915" },
            { "title": "The Great Revegetation", "link": "index.php?page=viewproblem2&cpid=916" },
            { "title": "Measuring Traffic", "link": "index.php?page=viewproblem2&cpid=917" }
          ]
        }
      },
      {
        "name": "January 2019",
        "url": "http://www.usaco.org/index.php?page=jan19results",
        "divisions": {
          "platinum": [
            { "title": "Redistricting", "link": "index.php?page=viewproblem2&cpid=900" },
            { "title": "Exercise Route", "link": "index.php?page=viewproblem2&cpid=901" },
            { "title": "Train Tracking 2", "link": "index.php?page=viewproblem2&cpid=902" }
          ],
          "gold": [
            { "title": "Cow Poetry", "link": "index.php?page=viewproblem2&cpid=897" },
            { "title": "Sleepy Cow Sorting", "link": "index.php?page=viewproblem2&cpid=898" },
            { "title": "Shortcut", "link": "index.php?page=viewproblem2&cpid=899" }
          ],
          "silver": [
            { "title": "Grass Planting", "link": "index.php?page=viewproblem2&cpid=894" },
            { "title": "Icy Perimeter", "link": "index.php?page=viewproblem2&cpid=895" },
            { "title": "Mountain View", "link": "index.php?page=viewproblem2&cpid=896" }
          ],
          "bronze": [
            { "title": "Shell Game", "link": "index.php?page=viewproblem2&cpid=891" },
            { "title": "Sleepy Cow Sorting", "link": "index.php?page=viewproblem2&cpid=892" },
            { "title": "Guess the Animal", "link": "index.php?page=viewproblem2&cpid=893" }
          ]
        }
      },
      {
        "name": "December 2018",
        "url": "http://www.usaco.org/index.php?page=dec18results",
        "divisions": {
          "platinum": [
            { "title": "Balance Beam", "link": "index.php?page=viewproblem2&cpid=864" },
            { "title": "Sort It Out", "link": "index.php?page=viewproblem2&cpid=865" },
            { "title": "The Cow Gathering", "link": "index.php?page=viewproblem2&cpid=866" }
          ],
          "gold": [
            { "title": "Fine Dining", "link": "index.php?page=viewproblem2&cpid=861" },
            { "title": "Cowpatibility", "link": "index.php?page=viewproblem2&cpid=862" },
            { "title": "Teamwork", "link": "index.php?page=viewproblem2&cpid=863" }
          ],
          "silver": [
            { "title": "Convention", "link": "index.php?page=viewproblem2&cpid=858" },
            { "title": "Convention II", "link": "index.php?page=viewproblem2&cpid=859" },
            { "title": "Mooyo Mooyo", "link": "index.php?page=viewproblem2&cpid=860" }
          ],
          "bronze": [
            { "title": "Mixing Milk", "link": "index.php?page=viewproblem2&cpid=855" },
            { "title": "The Bucket List", "link": "index.php?page=viewproblem2&cpid=856" },
            { "title": "Back and Forth", "link": "index.php?page=viewproblem2&cpid=857" }
          ]
        }
      }
    ]
  },
  {
    "year": "2017-2018",
    "contests": [
      {
        "name": "US Open 2018",
        "url": "http://www.usaco.org/index.php?page=open18results",
        "divisions": {
          "platinum": [
            { "title": "Out of Sorts", "link": "index.php?page=viewproblem2&cpid=840" },
            { "title": "Train Tracking", "link": "index.php?page=viewproblem2&cpid=841" },
            { "title": "Disruption", "link": "index.php?page=viewproblem2&cpid=842" }
          ],
          "gold": [
            { "title": "Out of Sorts", "link": "index.php?page=viewproblem2&cpid=837" },
            { "title": "Milking Order", "link": "index.php?page=viewproblem2&cpid=838" },
            { "title": "Talent Show", "link": "index.php?page=viewproblem2&cpid=839" }
          ],
          "silver": [
            { "title": "Out of Sorts", "link": "index.php?page=viewproblem2&cpid=834" },
            { "title": "Lemonade Line", "link": "index.php?page=viewproblem2&cpid=835" },
            { "title": "Multiplayer Moo", "link": "index.php?page=viewproblem2&cpid=836" }
          ],
          "bronze": [
            { "title": "Team Tic Tac Toe", "link": "index.php?page=viewproblem2&cpid=831" },
            { "title": "Milking Order", "link": "index.php?page=viewproblem2&cpid=832" },
            { "title": "Family Tree", "link": "index.php?page=viewproblem2&cpid=833" }
          ]
        }
      },
      {
        "name": "February 2018",
        "url": "http://www.usaco.org/index.php?page=feb18results",
        "divisions": {
          "platinum": [
            { "title": "Slingshot", "link": "index.php?page=viewproblem2&cpid=816" },
            { "title": "New Barns", "link": "index.php?page=viewproblem2&cpid=817" },
            { "title": "Cow Gymnasts", "link": "index.php?page=viewproblem2&cpid=818" }
          ],
          "gold": [
            { "title": "Snow Boots", "link": "index.php?page=viewproblem2&cpid=813" },
            { "title": "Directory Traversal", "link": "index.php?page=viewproblem2&cpid=814" },
            { "title": "Taming the Herd", "link": "index.php?page=viewproblem2&cpid=815" }
          ],
          "silver": [
            { "title": "Rest Stops", "link": "index.php?page=viewproblem2&cpid=810" },
            { "title": "Snow Boots", "link": "index.php?page=viewproblem2&cpid=811" },
            { "title": "Teleportation", "link": "index.php?page=viewproblem2&cpid=812" }
          ],
          "bronze": [
            { "title": "Teleportation", "link": "index.php?page=viewproblem2&cpid=807" },
            { "title": "Hoofball", "link": "index.php?page=viewproblem2&cpid=808" },
            { "title": "Taming the Herd", "link": "index.php?page=viewproblem2&cpid=809" }
          ]
        }
      },
      {
        "name": "January 2018",
        "url": "http://www.usaco.org/index.php?page=jan18results",
        "divisions": {
          "platinum": [
            { "title": "Lifeguards", "link": "index.php?page=viewproblem2&cpid=792" },
            { "title": "Cow at Large", "link": "index.php?page=viewproblem2&cpid=793" },
            { "title": "Sprinklers", "link": "index.php?page=viewproblem2&cpid=794" }
          ],
          "gold": [
            { "title": "MooTube", "link": "index.php?page=viewproblem2&cpid=789" },
            { "title": "Cow at Large", "link": "index.php?page=viewproblem2&cpid=790" },
            { "title": "Stamp Painting", "link": "index.php?page=viewproblem2&cpid=791" }
          ],
          "silver": [
            { "title": "Lifeguards", "link": "index.php?page=viewproblem2&cpid=786" },
            { "title": "Rental Service", "link": "index.php?page=viewproblem2&cpid=787" },
            { "title": "MooTube", "link": "index.php?page=viewproblem2&cpid=788" }
          ],
          "bronze": [
            { "title": "Blocked Billboard II", "link": "index.php?page=viewproblem2&cpid=783" },
            { "title": "Lifeguards", "link": "index.php?page=viewproblem2&cpid=784" },
            { "title": "Out of Place", "link": "index.php?page=viewproblem2&cpid=785" }
          ]
        }
      },
      {
        "name": "December 2017",
        "url": "http://www.usaco.org/index.php?page=dec17results",
        "divisions": {
          "platinum": [
            { "title": "Standing Out from the Herd", "link": "index.php?page=viewproblem2&cpid=768" },
            { "title": "Push a Box", "link": "index.php?page=viewproblem2&cpid=769" },
            { "title": "Greedy Gift Takers", "link": "index.php?page=viewproblem2&cpid=770" }
          ],
          "gold": [
            { "title": "A Pie for a Pie", "link": "index.php?page=viewproblem2&cpid=765" },
            { "title": "Barn Painting", "link": "index.php?page=viewproblem2&cpid=766" },
            { "title": "Haybale Feast", "link": "index.php?page=viewproblem2&cpid=767" }
          ],
          "silver": [
            { "title": "My Cow Ate My Homework", "link": "index.php?page=viewproblem2&cpid=762" },
            { "title": "Milk Measurement", "link": "index.php?page=viewproblem2&cpid=763" },
            { "title": "The Bovine Shuffle", "link": "index.php?page=viewproblem2&cpid=764" }
          ],
          "bronze": [
            { "title": "Blocked Billboard", "link": "index.php?page=viewproblem2&cpid=759" },
            { "title": "The Bovine Shuffle", "link": "index.php?page=viewproblem2&cpid=760" },
            { "title": "Milk Measurement", "link": "index.php?page=viewproblem2&cpid=761" }
          ]
        }
      }
    ]
  },
  {
    "year": "2016-2017",
    "contests": [
      {
        "name": "US Open 2017",
        "url": "http://www.usaco.org/index.php?page=open17results",
        "divisions": {
          "platinum": [
            { "title": "Modern Art", "link": "index.php?page=viewproblem2&cpid=744" },
            { "title": "Switch Grass", "link": "index.php?page=viewproblem2&cpid=745" },
            { "title": "COWBASIC", "link": "index.php?page=viewproblem2&cpid=746" }
          ],
          "gold": [
            { "title": "Bovine Genomics", "link": "index.php?page=viewproblem2&cpid=741" },
            { "title": "Modern Art 2", "link": "index.php?page=viewproblem2&cpid=743" }
          ],
          "silver": [
            { "title": "Paired Up", "link": "index.php?page=viewproblem2&cpid=738" },
            { "title": "Bovine Genomics", "link": "index.php?page=viewproblem2&cpid=739" },
            { "title": "Where's Bessie?", "link": "index.php?page=viewproblem2&cpid=740" }
          ],
          "bronze": [
            { "title": "The Lost Cow", "link": "index.php?page=viewproblem2&cpid=735" },
            { "title": "Bovine Genomics", "link": "index.php?page=viewproblem2&cpid=736" },
            { "title": "Modern Art", "link": "index.php?page=viewproblem2&cpid=737" }
          ]
        }
      },
      {
        "name": "February 2017",
        "url": "http://www.usaco.org/index.php?page=feb17results",
        "divisions": {
          "platinum": [
            { "title": "Why Did the Cow Cross the Road", "link": "index.php?page=viewproblem2&cpid=720" },
            { "title": "Why Did the Cow Cross the Road II", "link": "index.php?page=viewproblem2&cpid=721" },
            { "title": "Why Did the Cow Cross the Road III", "link": "index.php?page=viewproblem2&cpid=722" }
          ],
          "gold": [
            { "title": "Why Did the Cow Cross the Road", "link": "index.php?page=viewproblem2&cpid=717" },
            { "title": "Why Did the Cow Cross the Road II", "link": "index.php?page=viewproblem2&cpid=718" },
            { "title": "Why Did the Cow Cross the Road III", "link": "index.php?page=viewproblem2&cpid=719" }
          ],
          "silver": [
            { "title": "Why Did the Cow Cross the Road", "link": "index.php?page=viewproblem2&cpid=714" },
            { "title": "Why Did the Cow Cross the Road II", "link": "index.php?page=viewproblem2&cpid=715" },
            { "title": "Why Did the Cow Cross the Road III", "link": "index.php?page=viewproblem2&cpid=716" }
          ],
          "bronze": [
            { "title": "Why Did the Cow Cross the Road", "link": "index.php?page=viewproblem2&cpid=711" },
            { "title": "Why Did the Cow Cross the Road II", "link": "index.php?page=viewproblem2&cpid=712" },
            { "title": "Why Did the Cow Cross the Road III", "link": "index.php?page=viewproblem2&cpid=713" }
          ]
        }
      },
      {
        "name": "January 2017",
        "url": "http://www.usaco.org/index.php?page=jan17results",
        "divisions": {
          "platinum": [
            { "title": "Promotion Counting", "link": "index.php?page=viewproblem2&cpid=696" },
            { "title": "Building a Tall Barn", "link": "index.php?page=viewproblem2&cpid=697" },
            { "title": "Subsequence Reversal", "link": "index.php?page=viewproblem2&cpid=698" }
          ],
          "gold": [
            { "title": "Balanced Photo", "link": "index.php?page=viewproblem2&cpid=693" },
            { "title": "Hoof, Paper, Scissors", "link": "index.php?page=viewproblem2&cpid=694" },
            { "title": "Cow Navigation", "link": "index.php?page=viewproblem2&cpid=695" }
          ],
          "silver": [
            { "title": "Cow Dance Show", "link": "index.php?page=viewproblem2&cpid=690" },
            { "title": "Hoof, Paper, Scissors", "link": "index.php?page=viewproblem2&cpid=691" },
            { "title": "Secret Cow Code", "link": "index.php?page=viewproblem2&cpid=692" }
          ],
          "bronze": [
            { "title": "Don't Be Last!", "link": "index.php?page=viewproblem2&cpid=687" },
            { "title": "Hoof, Paper, Scissors", "link": "index.php?page=viewproblem2&cpid=688" },
            { "title": "Cow Tipping", "link": "index.php?page=viewproblem2&cpid=689" }
          ]
        }
      },
      {
        "name": "December 2016",
        "url": "http://www.usaco.org/index.php?page=dec16results",
        "divisions": {
          "platinum": [
            { "title": "Lots of Triangles", "link": "index.php?page=viewproblem2&cpid=672" },
            { "title": "Team Building", "link": "index.php?page=viewproblem2&cpid=673" },
            { "title": "Robotic Cow Herd", "link": "index.php?page=viewproblem2&cpid=674" }
          ],
          "gold": [
            { "title": "Moocast", "link": "index.php?page=viewproblem2&cpid=669" },
            { "title": "Cow Checklist", "link": "index.php?page=viewproblem2&cpid=670" },
            { "title": "Lasers and Mirrors", "link": "index.php?page=viewproblem2&cpid=671" }
          ],
          "silver": [
            { "title": "Counting Haybales", "link": "index.php?page=viewproblem2&cpid=666" },
            { "title": "Cities and States", "link": "index.php?page=viewproblem2&cpid=667" },
            { "title": "Moocast", "link": "index.php?page=viewproblem2&cpid=668" }
          ],
          "bronze": [
            { "title": "Square Pasture", "link": "index.php?page=viewproblem2&cpid=663" },
            { "title": "Block Game", "link": "index.php?page=viewproblem2&cpid=664" },
            { "title": "The Cow-Signal", "link": "index.php?page=viewproblem2&cpid=665" }
          ]
        }
      }
    ]
  },
  {
    "year": "2015-2016",
    "contests": [
      {
        "name": "US Open 2016",
        "url": "http://www.usaco.org/index.php?page=open16results",
        "divisions": {
          "platinum": [
            { "title": "262144", "link": "index.php?page=viewproblem2&cpid=648" },
            { "title": "Bull in a China Shop", "link": "index.php?page=viewproblem2&cpid=649" },
            { "title": "Landscaping", "link": "index.php?page=viewproblem2&cpid=650" }
          ],
          "gold": [
            { "title": "Splitting the Field", "link": "index.php?page=viewproblem2&cpid=645" },
            { "title": "Closing the Farm", "link": "index.php?page=viewproblem2&cpid=646" },
            { "title": "248", "link": "index.php?page=viewproblem2&cpid=647" }
          ],
          "silver": [
            { "title": "Field Reduction", "link": "index.php?page=viewproblem2&cpid=642" },
            { "title": "Diamond Collector", "link": "index.php?page=viewproblem2&cpid=643" },
            { "title": "Closing the Farm", "link": "index.php?page=viewproblem2&cpid=644" }
          ],
          "bronze": [
            { "title": "Diamond Collector", "link": "index.php?page=viewproblem2&cpid=639" },
            { "title": "Bull in a China Shop", "link": "index.php?page=viewproblem2&cpid=640" },
            { "title": "Field Reduction", "link": "index.php?page=viewproblem2&cpid=641" }
          ]
        }
      },
      {
        "name": "February 2016",
        "url": "http://www.usaco.org/index.php?page=feb16results",
        "divisions": {
          "platinum": [
            { "title": "Load Balancing", "link": "index.php?page=viewproblem2&cpid=624" },
            { "title": "Fenced In", "link": "index.php?page=viewproblem2&cpid=625" },
            { "title": "Circular Barn", "link": "index.php?page=viewproblem2&cpid=626" }
          ],
          "gold": [
            { "title": "Circular Barn", "link": "index.php?page=viewproblem2&cpid=621" },
            { "title": "Circular Barn Revisited", "link": "index.php?page=viewproblem2&cpid=622" },
            { "title": "Fenced In", "link": "index.php?page=viewproblem2&cpid=623" }
          ],
          "silver": [
            { "title": "Circular Barn", "link": "index.php?page=viewproblem2&cpid=618" },
            { "title": "Load Balancing", "link": "index.php?page=viewproblem2&cpid=619" },
            { "title": "Milk Pails", "link": "index.php?page=viewproblem2&cpid=620" }
          ],
          "bronze": [
            { "title": "Milk Pails", "link": "index.php?page=viewproblem2&cpid=615" },
            { "title": "Circular Barn", "link": "index.php?page=viewproblem2&cpid=616" },
            { "title": "Load Balancing", "link": "index.php?page=viewproblem2&cpid=617" }
          ]
        }
      },
      {
        "name": "January 2016",
        "url": "http://www.usaco.org/index.php?page=jan16results",
        "divisions": {
          "platinum": [
            { "title": "Fort Moo", "link": "index.php?page=viewproblem2&cpid=600" },
            { "title": "Mowing the Field", "link": "index.php?page=viewproblem2&cpid=601" },
            { "title": "Lights Out", "link": "index.php?page=viewproblem2&cpid=602" }
          ],
          "gold": [
            { "title": "Angry Cows", "link": "index.php?page=viewproblem2&cpid=597" },
            { "title": "Radio Contact", "link": "index.php?page=viewproblem2&cpid=598" },
            { "title": "Lights Out", "link": "index.php?page=viewproblem2&cpid=599" }
          ],
          "silver": [
            { "title": "Angry Cows", "link": "index.php?page=viewproblem2&cpid=594" },
            { "title": "Subsequences Summing to Sevens", "link": "index.php?page=viewproblem2&cpid=595" },
            { "title": "Build Gates", "link": "index.php?page=viewproblem2&cpid=596" }
          ],
          "bronze": [
            { "title": "Promotion Counting", "link": "index.php?page=viewproblem2&cpid=591" },
            { "title": "Angry Cows", "link": "index.php?page=viewproblem2&cpid=592" },
            { "title": "Mowing the Field", "link": "index.php?page=viewproblem2&cpid=593" }
          ]
        }
      },
      {
        "name": "December 2015",
        "url": "http://www.usaco.org/index.php?page=dec15results",
        "divisions": {
          "platinum": [
            { "title": "Max Flow", "link": "index.php?page=viewproblem2&cpid=576" },
            { "title": "High Card Low Card (Platinum)", "link": "index.php?page=viewproblem2&cpid=577" },
            { "title": "Counting Haybales", "link": "index.php?page=viewproblem2&cpid=578" }
          ],
          "gold": [
            { "title": "High Card Low Card (Gold)", "link": "index.php?page=viewproblem2&cpid=573" },
            { "title": "Fruit Feast", "link": "index.php?page=viewproblem2&cpid=574" },
            { "title": "Bessie's Dream", "link": "index.php?page=viewproblem2&cpid=575" }
          ],
          "silver": [
            { "title": "Switching on the Lights", "link": "index.php?page=viewproblem2&cpid=570" },
            { "title": "High Card Wins", "link": "index.php?page=viewproblem2&cpid=571" },
            { "title": "Breed Counting", "link": "index.php?page=viewproblem2&cpid=572" }
          ],
          "bronze": [
            { "title": "Fence Painting", "link": "index.php?page=viewproblem2&cpid=567" },
            { "title": "Speeding Ticket", "link": "index.php?page=viewproblem2&cpid=568" },
            { "title": "Contaminated Milk", "link": "index.php?page=viewproblem2&cpid=569" }
          ]
        }
      }
    ]
  },
  {
    "year": "2014-2015",
    "contests": [
      {
        "name": "US Open 2015",
        "url": "http://www.usaco.org/index.php?page=open15results",
        "divisions": {
          "gold": [
            { "title": "Googol", "link": "index.php?page=viewproblem2&cpid=552" },
            { "title": "Palindromic Paths", "link": "index.php?page=viewproblem2&cpid=553" },
            { "title": "Trapped in the Haybales (Gold)", "link": "index.php?page=viewproblem2&cpid=554" }
          ],
          "silver": [
            { "title": "Bessie Goes Moo", "link": "index.php?page=viewproblem2&cpid=549" },
            { "title": "Trapped in the Haybales (Silver)", "link": "index.php?page=viewproblem2&cpid=550" },
            { "title": "Bessie's Birthday Buffet", "link": "index.php?page=viewproblem2&cpid=551" }
          ],
          "bronze": [
            { "title": "Moocryption", "link": "index.php?page=viewproblem2&cpid=545" },
            { "title": "Bessie Gets Even", "link": "index.php?page=viewproblem2&cpid=546" },
            { "title": "Trapped in the Haybales (Bronze)", "link": "index.php?page=viewproblem2&cpid=547" },
            { "title": "Palindromic Paths (Bronze)", "link": "index.php?page=viewproblem2&cpid=548" }
          ]
        }
      },
      {
        "name": "February 2015",
        "url": "http://www.usaco.org/index.php?page=feb15results",
        "divisions": {
          "gold": [
            { "title": "Cow Hopscotch (Gold)", "link": "index.php?page=viewproblem2&cpid=532" },
            { "title": "Censoring (Gold)", "link": "index.php?page=viewproblem2&cpid=533" },
            { "title": "Fencing the Herd", "link": "index.php?page=viewproblem2&cpid=534" }
          ],
          "silver": [
            { "title": "Censoring (Silver)", "link": "index.php?page=viewproblem2&cpid=529" },
            { "title": "Cow Hopscotch (Silver)", "link": "index.php?page=viewproblem2&cpid=530" },
            { "title": "Superbull", "link": "index.php?page=viewproblem2&cpid=531" }
          ],
          "bronze": [
            { "title": "Censoring (Bronze)", "link": "index.php?page=viewproblem2&cpid=526" },
            { "title": "COW", "link": "index.php?page=viewproblem2&cpid=527" },
            { "title": "Cow Hopscotch (Bronze)", "link": "index.php?page=viewproblem2&cpid=528" }
          ]
        }
      },
      {
        "name": "January 2015",
        "url": "http://www.usaco.org/index.php?page=jan15results",
        "divisions": {
          "gold": [
            { "title": "Cow Rectangles", "link": "index.php?page=viewproblem2&cpid=514" },
            { "title": "Moovie Mooving", "link": "index.php?page=viewproblem2&cpid=515" },
            { "title": "Grass Cownoisseur", "link": "index.php?page=viewproblem2&cpid=516" }
          ],
          "silver": [
            { "title": "Stampede", "link": "index.php?page=viewproblem2&cpid=511" },
            { "title": "Cow Routing", "link": "index.php?page=viewproblem2&cpid=512" },
            { "title": "Meeting Time", "link": "index.php?page=viewproblem2&cpid=513" }
          ],
          "bronze": [
            { "title": "Cow Routing", "link": "index.php?page=viewproblem2&cpid=507" },
            { "title": "Cow Routing II", "link": "index.php?page=viewproblem2&cpid=508" },
            { "title": "It's All About the Base", "link": "index.php?page=viewproblem2&cpid=509" },
            { "title": "Meeting Time", "link": "index.php?page=viewproblem2&cpid=510" }
          ]
        }
      },
      {
        "name": "December 2014",
        "url": "http://www.usaco.org/index.php?page=dec14results",
        "divisions": {
          "gold": [
            { "title": "Guard Mark", "link": "index.php?page=viewproblem2&cpid=494" },
            { "title": "Marathon", "link": "index.php?page=viewproblem2&cpid=495" },
            { "title": "Cow Jog", "link": "index.php?page=viewproblem2&cpid=496" }
          ],
          "silver": [
            { "title": "Piggyback", "link": "index.php?page=viewproblem2&cpid=491" },
            { "title": "Marathon", "link": "index.php?page=viewproblem2&cpid=492" },
            { "title": "Cow Jog", "link": "index.php?page=viewproblem2&cpid=493" }
          ],
          "bronze": [
            { "title": "Marathon", "link": "index.php?page=viewproblem2&cpid=487" },
            { "title": "Crosswords", "link": "index.php?page=viewproblem2&cpid=488" },
            { "title": "Cow Jog", "link": "index.php?page=viewproblem2&cpid=489" },
            { "title": "Learning by Example", "link": "index.php?page=viewproblem2&cpid=490" }
          ]
        }
      }
    ]
  }
];