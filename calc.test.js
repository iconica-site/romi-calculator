const test=require("node:test");
const assert=require("node:assert/strict");
const {calculate}=require("./calc.js");
const base={media:60000,management:15000,setup:0,leads:30,orders:6,average:100000,margin:40};
test("gross-profit ROMI, CPL and break-even",()=>{
  const x=calculate(base);
  assert.equal(x.romi,2.2);assert.equal(x.gross,240000);assert.equal(x.net,165000);
  assert.equal(x.cpl,2500);assert.equal(x.maxCpl,8000);assert.equal(x.breakEven,.0625);
});
test("zero spend does not imply infinite ROMI",()=>{
  const x=calculate({...base,media:0,management:0});
  assert.equal(x.romi,null);assert.equal(x.cpl,0);assert.equal(x.breakEven,0);
});
test("zero leads and zero margin make ratios unavailable",()=>{
  const x=calculate({...base,leads:0,orders:0});
  assert.equal(x.cpl,null);assert.equal(x.maxCpl,null);assert.equal(x.breakEven,null);
  assert.equal(calculate({...base,margin:0}).breakEven,null);
});
test("loss and impossible break-even",()=>{
  const x=calculate({...base,orders:1,average:1000});
  assert.ok(x.romi<0);assert.ok(x.breakEven>1);
});
test("invalid inputs are rejected",()=>{
  for(const changes of [{leads:2.5},{orders:31},{margin:101},{media:-1},{average:""},{margin:NaN},{margin:Infinity}])assert.ok(calculate({...base,...changes}).errors);
});
test("numeric text inputs are supported",()=>assert.deepEqual(calculate(Object.fromEntries(Object.entries(base).map(([k,v])=>[k,String(v)]))),calculate(base)));
