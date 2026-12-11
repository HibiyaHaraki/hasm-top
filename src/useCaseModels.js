const text = (en, ja) => ({ en, ja });

function createModel(id, experiences, facts, links) {
  const personId = `${id}-person`;
  const experienceId = (key) => `${id}-experience-${key}`;
  const factId = (key) => `${id}-fact-${key}`;

  return {
    id,
    model: {
      people: [{ person_id: personId, person_name: text('You', 'あなた') }],
      experiences: experiences.map(([key, name, parents]) => ({
        experience_id: experienceId(key),
        experience_name: name,
        parent_experience_ids: parents.map(experienceId),
        person_id: personId,
      })),
      facts: facts.map(([key, name, occurredAt, experience]) => ({
        fact_id: factId(key),
        fact_name: name,
        occurred_at: occurredAt,
        experience_ids: [experienceId(experience)],
      })),
      links: links.map(([key, name, from, to]) => ({
        link_id: `${id}-link-${key}`,
        link_name: name,
        link_type: 'relationship',
        related_ids: [factId(from), factId(to)],
      })),
    },
  };
}

export const USE_CASE_HASM_MODELS = [
  createModel('uc01', [
    ['life', text('My work', '仕事の記録'), []],
    ['project', text('A difficult project', '難航したプロジェクト'), ['life']],
    ['growth', text('Building confidence', '自信を取り戻す'), ['life']],
  ], [
    ['f1', text('Project delivery fell behind schedule', '納期が遅れた'), '2024-01-08', 'project'],
    ['f2', text('Found the root cause in test logs', 'テストログから原因を特定した'), '2024-01-10', 'project'],
    ['f3', text('Shipped a stable fix with the team', 'チームで安定した修正をリリースした'), '2024-01-12', 'project'],
    ['f4', text('Retrospective recorded the debugging steps', '振り返りに調査手順を記録した'), '2024-01-15', 'growth'],
    ['f5', text('Reused the method on a later task', '後日の作業でも同じ手順を活用した'), '2024-02-01', 'growth'],
  ], [
    ['l1', text('Effort through a setback', '困難を越えた取り組み'), 'f1', 'f3'],
    ['l2', text('A method worth repeating', '再利用できる解決方法'), 'f2', 'f5'],
  ]),
  createModel('uc02', [
    ['life', text('My daily work', '日々の仕事'), []],
    ['routine', text('Monthly reporting', '月次レポート業務'), ['life']],
    ['growth', text('A more effective routine', '仕事の進め方の変化'), ['life']],
  ], [
    ['f1', text('Started preparing the monthly report manually', '月次レポートを手作業で作り始めた'), '2023-10-02', 'routine'],
    ['f2', text('Noticed the same steps repeated each month', '毎月同じ手順を繰り返していると気づいた'), '2024-01-05', 'routine'],
    ['f3', text('Automated the data summary', 'データ集計を自動化した'), '2024-02-02', 'growth'],
    ['f4', text('Preparation time fell from 30 to 5 minutes', '作業時間が30分から5分に短縮した'), '2024-02-05', 'growth'],
    ['f5', text('Compared this month with the first report', '初回のレポートと今月分を比較した'), '2024-03-01', 'life'],
  ], [
    ['l1', text('Repeated work revealed an opportunity', '繰り返し作業から改善点を発見'), 'f2', 'f3'],
    ['l2', text('Visible progress over time', '時間とともに見えた成長'), 'f1', 'f4'],
  ]),
  createModel('uc03', [
    ['life', text('My career', 'キャリアの記録'), []],
    ['projects', text('Projects and teamwork', 'プロジェクトとチーム活動'), ['life']],
    ['strengths', text('Career strengths', 'キャリアの強み'), ['life']],
  ], [
    ['f1', text('Built a tool to simplify a data workflow', 'データ処理を簡単にするツールを作った'), '2023-06-10', 'projects'],
    ['f2', text('Helped a teammate diagnose a recurring issue', '同僚の繰り返す問題の調査を支援した'), '2023-09-14', 'projects'],
    ['f3', text('Documented the approach for the team', 'チーム向けに手順を文書化した'), '2023-09-20', 'projects'],
    ['f4', text('Used the same approach in a new project', '新しいプロジェクトでも同じ方法を使った'), '2024-02-01', 'strengths'],
    ['f5', text('Prepared examples for a career interview', '面談用に具体例を整理した'), '2024-02-15', 'strengths'],
  ], [
    ['l1', text('A strength repeated across projects', '複数の経験に共通する強み'), 'f1', 'f4'],
    ['l2', text('Team support made the skill visible', 'チーム支援で見えたスキル'), 'f2', 'f5'],
  ]),
  createModel('uc04', [
    ['life', text('My working life', '仕事の歩み'), []],
    ['oldrole', text('An earlier project', '以前のプロジェクト'), ['life']],
    ['newrole', text('Finding purpose in a new role', '新しい仕事の意義を探す'), ['life']],
  ], [
    ['f1', text('Joined a new team', '新しいチームに異動した'), '2024-04-01', 'newrole'],
    ['f2', text('Routine tasks made the purpose unclear', '定型作業が続き、目的を見失った'), '2024-05-10', 'newrole'],
    ['f3', text('Earlier project notes described enjoying data design', '以前の記録にデータ設計の面白さが残っていた'), '2023-11-18', 'oldrole'],
    ['f4', text('Proposed redesigning the current workflow', '現在の業務フローの見直しを提案した'), '2024-06-03', 'newrole'],
    ['f5', text('Started a small improvement project', '小さな改善プロジェクトを始めた'), '2024-06-12', 'newrole'],
  ], [
    ['l1', text('An earlier interest informs current work', '過去の関心が今の仕事につながる'), 'f3', 'f4'],
    ['l2', text('A decision restored a sense of purpose', '行動を通じて納得感を取り戻す'), 'f2', 'f5'],
  ]),
  createModel('uc05', [
    ['life', text('My engineering work', 'エンジニアの仕事'), []],
    ['incident', text('A recurring service incident', '繰り返すサービス障害'), ['life']],
    ['learning', text('Troubleshooting knowledge', 'トラブル対応の知見'), ['life']],
  ], [
    ['f1', text('A service timed out during a release', 'リリース中にサービスがタイムアウトした'), '2023-11-06', 'incident'],
    ['f2', text('Past notes traced a similar issue to a cache setting', '過去の記録からキャッシュ設定が原因と分かった'), '2023-11-07', 'learning'],
    ['f3', text('Recorded why the cache setting was changed', 'キャッシュ設定を変更した判断理由を記録した'), '2023-11-07', 'learning'],
    ['f4', text('The timeout returned during a later release', '後日のリリースでも同じ遅延が発生した'), '2024-02-19', 'incident'],
    ['f5', text('Applied the earlier fix and restored service', '以前の修正を適用し、サービスを復旧した'), '2024-02-19', 'incident'],
  ], [
    ['l1', text('Same symptom, known cause', '同じ症状と既知の原因'), 'f1', 'f4'],
    ['l2', text('The reasoning made the fix reusable', '判断理由が解決策の再利用を支える'), 'f3', 'f5'],
  ]),
  createModel('uc06', [
    ['life', text('My learning journey', '学習の記録'), []],
    ['study', text('Learning a programming language', 'プログラミング学習'), ['life']],
    ['practice', text('Putting ideas into practice', '知識を実践につなげる'), ['life']],
  ], [
    ['f1', text('Read an article about asynchronous tasks', '非同期処理の記事を読んだ'), '2024-03-03', 'study'],
    ['f2', text('A sample script failed on a type mismatch', 'サンプルコードで型の不一致が起きた'), '2024-03-05', 'study'],
    ['f3', text('Connected the error to the article notes', 'エラーと記事のメモを結びつけた'), '2024-03-08', 'study'],
    ['f4', text('Built a working task queue', '動作するタスクキューを作った'), '2024-03-16', 'practice'],
    ['f5', text('Reused the concept in another project', '別のプロジェクトでも概念を応用した'), '2024-04-02', 'practice'],
  ], [
    ['l1', text('The error clarified the concept', 'エラーが理解を深めた'), 'f2', 'f3'],
    ['l2', text('Study became reusable knowledge', '学びが応用できる知識になる'), 'f1', 'f5'],
  ]),
  createModel('uc07', [
    ['life', text('My project history', 'プロジェクトの記録'), []],
    ['decision', text('Choosing a database', 'データベースの選定'), ['life']],
    ['handover', text('Passing on the decision context', '判断の背景を引き継ぐ'), ['life']],
  ], [
    ['f1', text('Compared two database options', '二つのデータベースを比較した'), '2024-01-10', 'decision'],
    ['f2', text('Selected one for its transaction support', 'トランザクション対応を理由に選定した'), '2024-01-12', 'decision'],
    ['f3', text('Recorded constraints and rejected alternatives', '制約と採用しなかった案を記録した'), '2024-01-12', 'decision'],
    ['f4', text('A teammate asked why the choice was made', '同僚から選定理由を尋ねられた'), '2024-08-03', 'handover'],
    ['f5', text('The original comparison answered the question', '当時の比較記録で疑問を解消した'), '2024-08-03', 'handover'],
  ], [
    ['l1', text('Constraints explain the decision', '制約が選定理由を説明する'), 'f1', 'f2'],
    ['l2', text('Decision notes support handover', '判断記録が引き継ぎを助ける'), 'f3', 'f5'],
  ]),
  createModel('uc08', [
    ['life', text('My everyday life', '日々の暮らし'), []],
    ['trip', text('A weekend trip', '週末の旅行'), ['life']],
    ['memories', text('Travel memories and ideas', '旅の思い出と次の興味'), ['life']],
  ], [
    ['f1', text('Visited a coastal town', '海辺の町を訪れた'), '2024-07-20', 'trip'],
    ['f2', text('Photographed the harbor at sunset', '夕暮れの港を撮影した'), '2024-07-20', 'trip'],
    ['f3', text('A local recommended a nearby walking route', '地元の人に散歩道を教えてもらった'), '2024-07-21', 'trip'],
    ['f4', text('Added the route and photo to the trip journal', '散歩道と写真を旅の記録に残した'), '2024-07-25', 'memories'],
    ['f5', text('Planned another visit around the walking route', '散歩道を中心に次の旅を計画した'), '2024-10-01', 'memories'],
  ], [
    ['l1', text('A photo reconnects place and moment', '写真が場所と思い出をつなぐ'), 'f1', 'f2'],
    ['l2', text('A small encounter inspired the next trip', '出会いが次の旅のきっかけになる'), 'f3', 'f5'],
  ]),
  createModel('uc09', [
    ['life', text('My everyday life', '日々の暮らし'), []],
    ['habits', text('Recurring interests', '繰り返し向かう関心'), ['life']],
    ['strengths', text('My personal guide', '自分らしさの発見'), ['life']],
  ], [
    ['f1', text('Saved several articles about accessible design', 'アクセシブルデザインの記事を何度も保存した'), '2023-12-10', 'habits'],
    ['f2', text('Spent weekends improving a small community website', '週末に地域サイトを改善した'), '2024-02-17', 'habits'],
    ['f3', text('Helped a friend make a form easier to use', '友人のフォームを使いやすくした'), '2024-03-06', 'strengths'],
    ['f4', text('Noticed the same design topic across notes', '複数の記録に同じ設計テーマが現れた'), '2024-03-15', 'strengths'],
    ['f5', text('Chose an accessibility project to explore next', '次にアクセシビリティの課題に取り組むと決めた'), '2024-04-01', 'strengths'],
  ], [
    ['l1', text('A repeated interest becomes a pattern', '繰り返す関心から傾向を発見'), 'f1', 'f4'],
    ['l2', text('Everyday actions guide the next choice', '日々の行動が次の選択を支える'), 'f2', 'f5'],
  ]),
  createModel('uc10', [
    ['life', text('My career decisions', 'キャリアの意思決定'), []],
    ['choices', text('Past choices and values', '過去の選択と価値観'), ['life']],
    ['consultation', text('A decision with AI', 'AIとの意思決定相談'), ['life']],
  ], [
    ['f1', text('Received an offer for a new role', '新しい仕事のオファーを受けた'), '2024-09-02', 'consultation'],
    ['f2', text('Earlier notes ranked autonomy as important', '以前の記録で裁量の大きさを重視していた'), '2023-05-10', 'choices'],
    ['f3', text('Chose a role with room to learn', '学ぶ余地のある仕事を選んだ'), '2023-06-01', 'choices'],
    ['f4', text('Compared the offer with the recorded priorities', 'オファーを記録済みの優先事項と比較した'), '2024-09-04', 'consultation'],
    ['f5', text('Asked an AI to challenge the comparison', '比較の妥当性をAIに問い直してもらった'), '2024-09-05', 'consultation'],
  ], [
    ['l1', text('Past values provide decision context', '過去の価値観が判断の文脈になる'), 'f2', 'f4'],
    ['l2', text('The model grounds an AI discussion', 'モデルがAIとの対話に文脈を与える'), 'f3', 'f5'],
  ]),
];

export function localizeUseCaseModel(model, language) {
  const getText = (value) => value[language] || value.en;
  return {
    ...model,
    people: model.people.map((person) => ({ ...person, person_name: getText(person.person_name) })),
    experiences: model.experiences.map((experience) => ({ ...experience, experience_name: getText(experience.experience_name) })),
    facts: model.facts.map((fact) => ({ ...fact, fact_name: getText(fact.fact_name) })),
    links: model.links.map((link) => ({ ...link, link_name: getText(link.link_name) })),
  };
}
