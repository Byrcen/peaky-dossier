/* === 数据回查(纯函数,无状态) ===
   原来这里还住着旧推理流程的判定层(caseStatus/accuseCorrect/connectMatches/
   linkExpectedAt/ratingFromCost/recordInstinct/threadLit/litThreads/
   casesCoveringScene/firstUnsolvedCase)—— 那套玩法在 v4 整体下线,清理波里
   连同它的 UI/样式/词表一并删除。剩下的这五个是全站通用的 id→数据回查。 */
function caseById(id){for(var i=0;i<CASES.length;i++)if(CASES[i].id===id)return CASES[i];}
function caseIndex(id){for(var i=0;i<CASES.length;i++)if(CASES[i].id===id)return i;return -1;}
function charById(id){for(var i=0;i<CHARACTERS.length;i++)if(CHARACTERS[i].id===id)return CHARACTERS[i];}
function sceneById(id){for(var i=0;i<SCENES.length;i++)if(SCENES[i].id===id)return SCENES[i];}
function pinById(id){for(var i=0;i<BOARD_PINS.length;i++)if(BOARD_PINS[i].id===id)return BOARD_PINS[i];}
