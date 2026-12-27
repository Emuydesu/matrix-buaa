'use strict';
function addReportButton(container,id,question,topic){
  const row=document.createElement('div');
  row.className='report-row';
  const button=document.createElement('button');
  button.type='button';
  button.textContent='答案有误';
  const info=document.createElement('small');
  info.textContent='在 GitHub 登录并提交公开反馈，仅预填题目信息。';
  button.onclick=()=>{
    const url=new URL('https://github.com/Emuydesu/matrix-buaa/issues/new');
    url.searchParams.set('title','[答案有误] '+question+' · '+topic);
    url.searchParams.set('body',[
      '<!-- matrix-buaa:'+id+' -->',
      '**题目**　'+question+' · '+topic,
      '',
      '**问题描述**',
      '请写明有疑问的答案或步骤，可附上你的推导。请勿填写个人信息。',''
    ].join('\n'));
    window.open(url.href,'_blank','noopener,noreferrer');
  };
  row.append(button,info);
  container.after(row);
}
