import { test } from "node:test";
import assert from "node:assert/strict";
import { initialLesson, freeFall, descent, reduceLesson, validParameters, defaults, evidence } from "../lesson.ts";
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+" != "+b);
test("free fall golden and scale cases",()=>{
  near(freeFall(19.62).time,2);near(freeFall(19.62).velocity,19.62);
  near(freeFall(0).time,0);near(freeFall(4*9.81).time,2*freeFall(9.81).time);
});
test("gradient descent golden, oscillation and zero cases",()=>{
  near(descent(.2,3,1)[1].loss,3.24);near(descent(.5,3,1)[1].x,0);
  near(descent(1,3,2)[2].x,3);near(descent(1.2,3,2)[2].loss,34.5744);
  assert.equal(descent(1.5,0,20).at(-1).loss,0);near(descent(0,3,20).at(-1).x,3);
  assert.ok(descent(.75,3,2)[2].loss<descent(.75,3,2)[1].loss);
});
test("validated parameters reject negative, nonfinite, extra, fractional and out-of-range",()=>{
  assert.equal(validParameters(defaults),true);
  for(const p of [{height:-1},{massA:0},{rate:NaN},{steps:1.5},{steps:21},{extra:1},{x:Infinity}])
    assert.equal(validParameters({...defaults,...p}),false);
});
test("both lessons enforce prediction, experiment, explanation, transfer, retry and evidence",()=>{
  for(const topic of ["free-fall","gradient-descent"]){
    let s=initialLesson(topic);
    assert.equal(reduceLesson(s,{type:"transfer",answer:0}),null);
    s=reduceLesson(s,{type:"reason",text:"A hypothesis"});
    s=reduceLesson(s,{type:"predict",answer:0});
    assert.equal(reduceLesson(s,{type:"set",parameters:{...defaults,height:-1}}),null);
    s=reduceLesson(s,{type:"set",parameters:{...defaults,height:10}});
    s=reduceLesson(s,{type:"observe"});s=reduceLesson(s,{type:"explain",text:"I observed the result."});
    s=reduceLesson(s,{type:"transfer",answer:2});assert.equal(evidence(s).demonstrated,false);
    s=reduceLesson(s,{type:"retry"});s=reduceLesson(s,{type:"observe"});
    s=reduceLesson(s,{type:"explain",text:"I revised my explanation."});
    s=reduceLesson(s,{type:"transfer",answer:topic==="free-fall"?1:0});
    assert.equal(evidence(s).demonstrated,true);assert.equal(evidence(s).attempts,2);
    assert.equal(reduceLesson(s,{type:"retry"}),null);
  }
});
test("early end is honest and cannot skip prediction by retry",()=>{
  const s=reduceLesson(initialLesson("free-fall"),{type:"end"});
  assert.equal(s.phase,"review");assert.equal(evidence(s).demonstrated,false);
  assert.equal(evidence(s).transferred,"Not assessed");assert.equal(reduceLesson(s,{type:"retry"}),null);
});
