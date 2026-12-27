'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const base='https://elhamamini1.github.io/fynx-docs/';
const routes=['','app/overview/','roadmap/now/'];
const attrs=tag=>Object.fromEntries([...tag.matchAll(/([\w:-]+)=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1],m[2]??m[3]??m[4]]));
const tags=(html,name)=>[...html.matchAll(new RegExp('<'+name+'\\b[^>]*>', 'gi'))].map(m=>attrs(m[0]));
test('configuration uses the serving Pages owner and original documentation root',()=>{
  const config=require('../docusaurus.config.js');
  assert.equal(config.url+config.baseUrl,base);
  assert.equal(config.organizationName,'elhamamini1');
  assert.equal(config.projectName,'fynx-docs');
  assert.equal(config.trailingSlash,true);
});
test('original document slugs and navigation remain reachable',()=>{
  for (const [i,src] of ['welcome','app/overview','roadmap/now'].entries()) {
    const markdown=read('../docs/'+src+'.md');
    assert.equal(markdown.match(/^slug: (.+)$/m)[1],'/'+routes[i].replace(/\/$/,''));
    assert.ok(read('sidebars.js').includes('"'+src+'"'));
  }
});
test('rendered canonicals, sharing and sitemap point to the same three pages',()=>{
  const map=read('build/sitemap.xml');
  const urls=[...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert.deepEqual(urls.sort(),routes.map(r=>base+r).sort());
  for (const r of routes) {
    const html=read('build/'+r+'index.html');
    assert.equal(tags(html,'link').find(t=>t.rel==='canonical')?.href,base+r);
    assert.equal(tags(html,'meta').find(t=>t.property==='og:url')?.content,base+r);
    assert.doesNotMatch(html,/ea-la\.github\.io|github\.com\/EA-LA|apps\.apple\.com|6752357210/i);
    const icon=tags(html,'link').find(t=>t.rel==='icon');
    assert.ok(icon?.href.startsWith('/fynx-docs/img/'));
    assert.ok(fs.statSync(path.join(__dirname,'../build',icon.href.slice('/fynx-docs/'.length))).size>64);
  }
});
test('generated links preserve workspace, help and repository recovery even on 404',()=>{
  for (const f of [...routes.map(r=>r+'index.html'),'404.html']) {
    const links=tags(read('build/'+f),'a').map(t=>t.href);
    for (const url of ['https://fynxnews.com/home','https://fynxnews.com/contact','https://github.com/elhamamini1/fynx-docs']) assert.ok(links.includes(url),f+' missing '+url);
    for (const url of links.filter(u=>u?.startsWith('/fynx-docs/'))) {
      const local=url.split(/[?#]/)[0].slice('/fynx-docs/'.length);
      assert.ok(fs.existsSync(path.join(__dirname,'../build',local,local.endsWith('/')||!local?'index.html':'')),f+' broken '+url);
    }
  }
  assert.ok(tags(read('build/app/overview/index.html'),'a').some(a=>a.href==='https://fynxnews.com/apps#iphone'));
});
