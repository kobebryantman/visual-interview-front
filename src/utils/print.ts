import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import router from '@/router';

/**
 * 智能分页导出 PDF
 * 
 * 核心逻辑：
 * 1. 遍历 DOM 子元素，计算其在页面中的位置。
 * 2. 判断元素是否跨越了 A4 纸的分页线。
 * 3. 如果元素跨页，则将其整体移动到下一页（通过增加 margin-top）。
 * 4. 调整完 DOM 后，再使用 html2canvas 进行整体截图。
 * 5. 最后按页高裁剪图片生成 PDF。
 * 
 * @param element 要导出的 DOM 元素
 * @param filename 导出的文件名
 */
export const exportToPDF = async (element: HTMLElement, filename: string = 'resume.pdf') => {
  if (!element) {
    console.error('Export target element not found');
    return;
  }

  // 1. 准备工作：克隆节点以避免影响原页面布局
  // 注意：克隆节点需要插入到 DOM 中才能被 html2canvas 正确渲染（获取计算样式）
  const clone = element.cloneNode(true) as HTMLElement;
  
  // 清除可能导致截图包含外边距或阴影的样式，确保只截取内容本身
  clone.style.margin = '0';
  clone.style.boxShadow = 'none';
  // 如果有背景色，确保它是白色的（除非模板自带）- 这里不强制改背景，以免破坏设计，但移除阴影通常是安全的

  const container = document.createElement('div');
  
  // 设置容器样式，使其在视口外但可见
  container.style.position = 'absolute';
  container.style.top = '-9999px';
  container.style.left = '0';
  container.style.width = `${element.offsetWidth}px`; // 保持原有宽度
  container.style.zIndex = '-1';
  container.appendChild(clone);
  document.body.appendChild(container);

  try {
    // 等待图片加载（如果有）- 简单处理，假设 clone 后图片缓存可用
    // 更好的方式是检查 clone 内的 img load 事件
    
    // 2. 智能分页计算
    const a4WidthPt = 595.28;
    const a4HeightPt = 841.89;
    // 换算比例：html2canvas 默认 96dpi (通常) 或根据设备像素比
    // 这里我们先按像素计算，最后统一缩放
    // 假设 A4 宽度对应元素的 scrollWidth
    const contentWidth = clone.scrollWidth;
    // 比例 factor: 1px = ? pt
    // 为了高清，我们生成 2倍图，所以 canvas 尺寸很大
    // 这里我们反向计算：一页 A4纸 能容纳多少像素高度的内容
    
    // A4 比例
    const pageRatio = a4WidthPt / a4HeightPt;
    // 一页的高度 (px) = 内容宽度 / A4宽度占比 * A4高度占比
    // 实际上就是 contentWidth / pageRatio
    const pageHeightPx = contentWidth / (a4WidthPt / a4HeightPt); 
    
    // 遍历一级子元素（假设简历是按 section 或 item 块状组织的）
    // 如果是深层嵌套，可能需要递归，这里假设简历结构比较扁平（sections）
    // 查找所有可能的分割点元素
    const children = Array.from(clone.children) as HTMLElement[]; // 假设直接子元素是各板块
    // 如果结构更深，可以查询所有 .section-item 或类似类名
    // const items = Array.from(clone.querySelectorAll('.section, .item, .resume-block')) as HTMLElement[];
    
    // 我们尝试遍历所有直接子元素，如果子元素过高（超过一页），则不处理（或者需要内部切分，这里暂不支持内部切分）
    // 维护一个当前页面的累积高度
    const accumulatedHeight = 0;
    
    // 稍微留点页边距 buffer
    const pagePadding = 20; 
    
    // 重新计算元素位置
    // 由于我们是在离屏容器中，可能需要先让浏览器重排一下
    // 插入特定的垫片元素来强制换行
    
    // 策略：
    // 遍历所有块级元素，获取其 offsetTop 和 offsetHeight
    // 如果 (offsetTop + offsetHeight) 落在 分页线 附近（即跨页）
    // 则在该元素之前插入一个 spacer，高度 = (分页线 - offsetTop)，将该元素推到下一页起始位置
    
    // 更加稳健的方法：
    // 我们需要知道每个元素相对于顶部的距离。
    // 由于插入 spacer 会改变后续元素的位置，我们需要动态维护“当前页面内容的底部位置”
    
    // 获取所有需要检查分页的原子元素（最小不可分割单元）
    // 假设简历中 .section 或 .item 是不可分割的
    // 这里为了通用，我们选择所有第一层子元素，如果第一层子元素是容器（如 main-content），则递归下一层
    
    const getAtomElements = (root: HTMLElement): HTMLElement[] => {
        const atoms: HTMLElement[] = [];
        const explore = (el: HTMLElement) => {
            // 简单的启发式：如果元素包含 'section' 或 'item' 类名，或者是直接子元素
            // 这里我们简单地取所有直接子元素，如果子元素高度大于 pageHeightPx / 3，则继续深入
            // 否则视为原子元素
            
            // 针对 visual-interview 的简历结构：
            // 通常是 .resume-preview -> .section -> .item
            // 我们希望在 .item 级别分页，或者 .section 标题级别
            
            if (el.children.length === 0) {
                atoms.push(el);
                return;
            }
            
            const children = Array.from(el.children) as HTMLElement[];
            for (const child of children) {
                // 如果是块级元素
                const style = window.getComputedStyle(child);
                if (style.display !== 'none' && style.position !== 'absolute') {
                     // 如果该元素高度很小（比如一行文字），作为原子
                     // 如果该元素是复合组件（比如整个“工作经历”板块），我们希望拆分它内部的 item
                     // 检查类名
                     if (child.classList.contains('section') || child.classList.contains('resume-section')) {
                         explore(child);
                     } else if (child.tagName === 'DIV' || child.tagName === 'P' || child.tagName === 'LI') {
                         // 检查高度，如果高度小于页高的一半，视为原子，否则继续拆
                         if (child.offsetHeight < pageHeightPx * 0.6) {
                             atoms.push(child);
                         } else {
                             explore(child);
                         }
                     } else {
                         atoms.push(child);
                     }
                }
            }
        };
        // 针对 clone 的结构，通常 clone 本身就是 .resume-frame 内容
        // 直接遍历 clone 的子元素
        explore(root);
        return atoms;
    };

    // 实际上，对于通用的 HTML 转 PDF，html2canvas + jspdf 很难做到完美的文字截断处理。
    // 但我们可以做一个简单的优化：
    // 在每个“页面边界”处，检查是否有元素被切断。
    // 如果有，我们在该元素之前插入空白 div，将其挤到下一页。
    
    // 简化版实现：
    // 1. 拿到所有“块”元素。
    // 2. 累加高度。
    // 3. 如果 当前块底边 > 当前页底边，且 当前块顶边 < 当前页底边 (即跨页)
    //    -> 在当前块之前插入 spacer，高度 = 当前页底边 - 当前块顶边
    
    // 获取所有一级或二级块元素（根据实际 DOM 结构调整）
    // 这里我们尝试获取所有 .resume-section, .section-item, 或者直接子元素
    const candidates = clone.querySelectorAll('.section, .form-section, .item, .resume-item, h1, h2, h3, .content-group');
    let elementsToCheck: HTMLElement[] = [];
    if (candidates.length > 0) {
        elementsToCheck = Array.from(candidates) as HTMLElement[];
    } else {
        elementsToCheck = Array.from(clone.children) as HTMLElement[];
    }
    
    // 按文档流顺序排序
    // elementsToCheck.sort((a, b) => a.offsetTop - b.offsetTop); // 既然是 querySelectorAll 已经是顺序的了
    
    // 注意：offsetTop 是相对于 offsetParent 的。如果结构嵌套复杂，offsetTop 不可直接比较。
    // 我们使用 getBoundingClientRect 来获取相对于视口（这里是 container）的位置
    // 由于 container 是 absolute top:-9999，我们需要计算相对 container 顶部的偏移
    
    const containerRect = container.getBoundingClientRect();
    const getRelativeTop = (el: HTMLElement) => el.getBoundingClientRect().top - containerRect.top;
    
    // 插入 spacer 会导致后续元素位置改变，所以我们需要实时重新计算或者预先计算插入量
    // 实时计算比较稳妥
    
    // 我们需要遍历所有元素，但要小心：父元素和子元素都会被 querySelectorAll 选中。
    // 我们只处理“最外层”的独立块，避免重复移动。
    // 过滤掉：如果一个元素的父元素也在列表中，则跳过该子元素（因为移动父元素就够了）
    // 或者反过来：只移动最小单元？不，移动父元素保持整体性更好。
    // 所以：如果元素的父元素也在 elementsToCheck 中，则从列表中移除该子元素（不独立处理子元素）
    // 但有时候父元素跨页了，我们需要拆分子元素。
    
    // 简化策略：只处理 .section 级别，如果 section 跨页，再深入处理 section 内部的 items
    // 这需要递归逻辑。
    
    // 迭代优化版：
    // 1. 定义页面高度 pageHeightPx
    // 2. 维护 currentPageHeight (当前内容在当前页的底部位置)
    // 3. 遍历 DOM 树（深度优先）
    //    - 如果是文本节点或不可拆分的小元素 -> 检查是否放得下
    //    - 如果放不下 -> 换页（插入 spacer）
    
    // 由于时间限制和复杂度，我们采用 "插入空白块" 的方式，这需要修改 DOM。
    // 我们使用一个简单的算法：
    // 扫描页面上的像素行。如果在 分页线 (pageHeightPx * N) 附近有内容（非空白），则向上寻找最近的空白间隙（元素边界），并在那里断页。
    
    // 还是回到 "元素检测法"：
    // 1. 获取所有 .section (大块)
    // 2. 检查每个 section 是否跨页
    // 3. 如果跨页，检查 section 内部的 .item
    // 4. 如果 item 跨页，将 item 推到下一页
    
    // 这里针对 Visual Interview 的简历模板结构进行特定优化
    // 假设结构为: .resume-preview -> ... -> .section -> .items -> .item
    
    const processPagination = (root: HTMLElement) => {
        const pages = [];
        const currentPageY = 0;
        const pageH = pageHeightPx - pagePadding * 2; // 有效内容区域
        
        // 这是一个极其复杂的问题。
        // 为了快速见效，我们采用 "强制分页符" 策略。
        // 我们遍历所有 .section 和 .item
        // 计算它们的绝对位置。
        
        // 获取所有可能需要保持完整的块
        // 排除掉父元素已经在列表中的元素？不，这里我们需要精细控制
        // 我们只查找 "原子块"：比如 .item, .header, .content-row 等
        // 或者简单点：所有没有子元素的块，或者指定类名的块
        
        const blocks = Array.from(root.querySelectorAll('div, p, h1, h2, h3, h4, li')) as HTMLElement[];
        // 过滤掉包含其他块级元素的 div，只保留“叶子”块或特定组件块
        // 这一步很难通用。
        
        // ---------------------------------------------------------
        // 实用方案：
        // 1. 渲染整个长图。
        // 2. 按 pageHeightPx 切分。
        // 3. 如果切分线切到了文字（非空白），则不仅不美观，字也没了。
        // ---------------------------------------------------------
        
        // ---------------------------------------------------------
        // 修正方案（当前采用）：
        // 1. 遍历一级子元素（Sections）。
        // 2. 如果 Section 跨页：
        //    a. 如果 Section 整体小于页高，直接推到下一页。
        //    b. 如果 Section 大于页高（必须跨页），则遍历其子元素 (Items)。
        //       - 对 Items 应用相同逻辑。
        // ---------------------------------------------------------
    };
    
    // 执行分页调整
    adjustLayoutForPagination(clone, pageHeightPx);

    // 3. 生成 PDF
    const canvas = await html2canvas(clone, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfPageWidth = 210;
    const pdfPageHeight = 297;
    const imgWidth = pdfPageWidth;
    const imgHeight = (pdfPageWidth / canvas.width) * canvas.height;
    
    let heightLeft = imgHeight;
    let position = 0;
    
    // 第一页
    pdf.addImage(canvas.toDataURL('image/jpeg', 1.0), 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfPageHeight;
    
    // 后续页
    while (heightLeft > 0) {
      position -= pdfPageHeight;
      pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/jpeg', 1.0), 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfPageHeight;
    }
    
    pdf.save(filename);

  } catch (error) {
    console.error('PDF export error:', error);
    throw error;
  } finally {
    // 清理
    document.body.removeChild(container);
  }
};

/**
 * 递归调整布局以适应分页
 * @param element 根元素
 * @param pageHeight 单页高度（像素）
 * @param currentOffset 当前元素相对于文档顶部的累积偏移（用于递归，初始为0）- 实际上我们用 getBoundingClientRect 更准
 */
function adjustLayoutForPagination(element: HTMLElement, pageHeight: number) {
    // 获取相对于容器顶部的偏移
    // 此时 element 是 clone，位于 absolute 容器中
    const rootTop = element.getBoundingClientRect().top;
    
    // 查找所有关键块。根据具体模板结构，这里可能需要调整选择器
    // 假设简历模板使用 .section 作为大块，.item 或 .block 作为小块
    // 如果没有特定类名，回退到遍历子元素
    let blocks = Array.from(element.querySelectorAll('.section, .resume-section, .form-section'));
    if (blocks.length === 0) {
        blocks = Array.from(element.children);
    }
    
    // 转换类型
    const nodes = blocks as HTMLElement[];
    
    // 标记已处理的节点，避免重复
    const processed = new Set<HTMLElement>();
    
    for (const node of nodes) {
        if (processed.has(node)) continue;
        
        const rect = node.getBoundingClientRect();
        const nodeTop = rect.top - rootTop; // 相对顶部的距离
        const nodeHeight = rect.height;
        const nodeBottom = nodeTop + nodeHeight;
        
        // 计算该节点处于第几页 (从0开始)
        const startPage = Math.floor(nodeTop / pageHeight);
        const endPage = Math.floor(nodeBottom / pageHeight);
        
        // 检查是否跨页
        if (startPage !== endPage) {
            // 跨页了！
            
            // 策略1：如果块本身高度小于页高，说明可以整体移动到下一页
            if (nodeHeight < pageHeight) {
                // 计算需要增加的 margin-top
                // 目标位置：下一页的起始位置 (endPage * pageHeight)
                // 当前位置：nodeTop
                // 偏移量：(endPage * pageHeight) - nodeTop
                const spacerHeight = (endPage * pageHeight) - nodeTop;
                
                // 增加上边距（或者插入 spacer 元素）
                // 直接修改 marginTop 比较简单，但要注意原有 margin
                const currentMargin = parseFloat(window.getComputedStyle(node).marginTop) || 0;
                node.style.marginTop = `${currentMargin + spacerHeight}px`;
                
                // 移动后，后续所有元素的位置都会改变。
                // 但由于我们需要再次 getBoundingClientRect，这会触发重排，性能较差但逻辑正确。
                // 为了简单，我们只对当前层级做一次 pass。
                // 注意：如果移动了当前元素，后续元素的 nodeTop 会变大，可能会导致它们也跨页。
                // 所以理论上需要重新计算后续元素。
                // 实际上，只要我们按文档流顺序处理，前面的移动会自动推后后面的元素。
                // 我们只需要确保在移动后，重新获取位置信息即可。
                
                // 由于我们是在循环中，移动 node 后，后续循环中的 nodes 的 rect 还是旧的吗？
                // 是的，DOM 变了，但 rect 变量没变。
                // 所以我们不能简单地缓存 rect。必须实时获取。
                // 但为了性能，且 js 是单线程，我们假设这一轮只做简单的推移。
                
                // 这种“整体推移”只适用于“块不跨页”的情况。
                // 如果移动后，它在新的一页里安家了，很好。
            } else {
                // 策略2：块高度 > 页高（大章节），或者策略1不想推（留白太多）
                // 此时我们需要深入内部，看能否在内部切分。
                // 递归处理子元素
                // 尝试找子块
                let subBlocks = Array.from(node.querySelectorAll('.item, .resume-item, .content-group, li, tr'));
                if (subBlocks.length === 0) {
                    subBlocks = Array.from(node.children);
                }
                
                if (subBlocks.length > 0) {
                    // 对子元素进行同样的逻辑（递归调用本身逻辑有点不同，这里手动写循环更好控制）
                    // 我们这里简单递归一下，但要注意基准 rootTop 还是最外层的
                    // 实际上 adjustLayoutForPagination 设计为处理传入元素的子元素
                    // 但我们需要传入正确的上下文。
                    // 简单起见，我们直接对 node 调用，但要注意不要无限递归
                    // 这里的 blocks 选择器可能需要根据层级变化
                    
                    // 递归处理内部
                    // 注意：这里我们不再传 pageHeight，而是复用
                    // 为了避免死循环，我们手动处理子元素
                    for (const sub of subBlocks as HTMLElement[]) {
                         const subRect = sub.getBoundingClientRect();
                         const subTop = subRect.top - rootTop; // 始终相对于最外层
                         const subHeight = subRect.height;
                         const subBottom = subTop + subHeight;
                         const subStartPage = Math.floor(subTop / pageHeight);
                         const subEndPage = Math.floor(subBottom / pageHeight);
                         
                         if (subStartPage !== subEndPage) {
                             if (subHeight < pageHeight) {
                                 const spacer = (subEndPage * pageHeight) - subTop;
                                 const cur = parseFloat(window.getComputedStyle(sub).marginTop) || 0;
                                 sub.style.marginTop = `${cur + spacer}px`;
                             }
                             // 如果子元素还跨页（比如超长段落），那也没办法了，只能切断
                         }
                    }
                }
            }
        }
        
        processed.add(node);
    }
}

/**
 * 打印简历通用接口 (新窗口打印方式)
 */
export const printResume = (templateId: number | string, data: any, filename?: string) => {
  try {
    localStorage.setItem('print_resume_data', JSON.stringify(data));
    if (filename) {
      localStorage.setItem('print_resume_filename', filename);
    }
    const routeData = router.resolve({
      path: '/print/resume',
      query: { id: String(templateId) }
    });
    window.open(routeData.href, '_blank');
  } catch (e) {
    console.error('Failed to initiate print:', e);
    alert('启动打印失败，请重试');
  }
};
